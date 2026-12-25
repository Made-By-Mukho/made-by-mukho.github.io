import React, { useRef, useState } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";
import { discographyTheme } from "../styles/theme";
import {
  discographyProjects,
  discographyEraLabel,
  activeEraLabel,
  discographyExperiences,
  discographyEducations,
  currentMainExperience,
  groupReleasesByYear,
  compareDiscographyLatestFirst,
} from "../data/Discography";
import { DiscographyProject, ReleaseGrade } from "../interfaces/Discography";
import ArtistHero from "./discography/ArtistHero";
import ReleaseToolbar, {
  DiscographyViewMode,
  GradeFilter,
} from "./discography/ReleaseToolbar";
import AlbumTimeline from "./discography/AlbumTimeline";
import TracklistTable from "./discography/TracklistTable";
import NowPlayingDock from "./discography/NowPlayingDock";
import InheritedSections, {
  InheritedFooter,
} from "./discography/InheritedSections";

const DiscographyView: React.FC = () => {
  const latestRelease = discographyProjects[0];

  const [viewMode, setViewMode] = useState<DiscographyViewMode>("combined");
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>("ALL");
  const [activeProject, setActiveProject] =
    useState<DiscographyProject>(latestRelease);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const discographySectionRef = useRef<HTMLElement | null>(null);
  const labelsSectionRef = useRef<HTMLDivElement | null>(null);
  const sessionsSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (target: HTMLElement | null) => {
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredProjects = discographyProjects.filter((project) => {
    if (gradeFilter !== "ALL" && project.releaseGrade !== gradeFilter) {
      return false;
    }
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      String(project.releaseYear).includes(query) ||
      project.releaseGrade.toLowerCase().includes(query)
    );
  });

  const yearGroups = groupReleasesByYear(filteredProjects);
  const descendingFilteredProjects = [...filteredProjects].sort(
    compareDiscographyLatestFirst,
  );

  const countByGrade = (grade: ReleaseGrade): number =>
    discographyProjects.filter((p) => p.releaseGrade === grade).length;

  const activeTrackIndex = discographyProjects.findIndex(
    (p) => p.id === activeProject.id,
  );

  const handleSelectPrevTrack = () => {
    if (discographyProjects.length === 0) return;
    const nextIdx =
      activeTrackIndex <= 0
        ? discographyProjects.length - 1
        : activeTrackIndex - 1;
    setActiveProject(discographyProjects[nextIdx]);
  };

  const handleSelectNextTrack = () => {
    if (discographyProjects.length === 0) return;
    const nextIdx =
      activeTrackIndex >= discographyProjects.length - 1
        ? 0
        : activeTrackIndex + 1;
    setActiveProject(discographyProjects[nextIdx]);
  };

  const handleShuffleTrack = () => {
    if (discographyProjects.length <= 1) return;
    const candidates = discographyProjects.filter(
      (p) => p.id !== activeProject.id,
    );
    const randomProject =
      candidates[Math.floor(Math.random() * candidates.length)];
    if (randomProject) {
      setActiveProject(randomProject);
    }
  };

  return (
    <ThemeProvider theme={discographyTheme}>
      <DiscographyScrollbarStyle />
      <PageWrapper>
        <ScrollableBody>
          <ArtistHero
            activeProject={activeProject}
            currentLabel={currentMainExperience}
            activeEraLabel={activeEraLabel}
            releaseCount={discographyProjects.length}
            labelCount={discographyExperiences.length}
            sessionCount={discographyEducations.length}
            onShuffleTrack={handleShuffleTrack}
            onScrollToDiscography={() =>
              scrollToSection(discographySectionRef.current)
            }
            onScrollToLabels={() => scrollToSection(labelsSectionRef.current)}
            onScrollToSessions={() =>
              scrollToSection(sessionsSectionRef.current)
            }
          />

          <ContentContainer>
            <SectionBlock ref={discographySectionRef}>
              <ReleaseToolbar
                eraLabel={discographyEraLabel}
                totalReleases={discographyProjects.length}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                gradeFilter={gradeFilter}
                onSelectAllGrades={() => setGradeFilter("ALL")}
                onToggleGrade={(grade) =>
                  setGradeFilter((prev) => (prev === grade ? "ALL" : grade))
                }
                countByGrade={countByGrade}
              />

              {filteredProjects.length === 0 ? (
                <EmptyState>검색 조건에 일치하는 릴리즈가 없습니다.</EmptyState>
              ) : (
                <>
                  {(viewMode === "combined" || viewMode === "albums") && (
                    <AlbumTimeline
                      yearGroups={yearGroups}
                      activeProjectId={activeProject.id}
                      onSelectProject={setActiveProject}
                    />
                  )}

                  {(viewMode === "combined" || viewMode === "tracklist") && (
                    <TracklistTable
                      projects={descendingFilteredProjects}
                      activeProjectId={activeProject.id}
                      onSelectProject={setActiveProject}
                    />
                  )}
                </>
              )}
            </SectionBlock>

            <InheritedSections
              eraLabel={discographyEraLabel}
              totalReleases={discographyProjects.length}
              labelsSectionRef={labelsSectionRef}
              sessionsSectionRef={sessionsSectionRef}
            />
          </ContentContainer>

          <InheritedFooter />
        </ScrollableBody>

        <NowPlayingDock
          activeProject={activeProject}
          totalReleases={discographyProjects.length}
          onSelectPrevTrack={handleSelectPrevTrack}
          onSelectNextTrack={handleSelectNextTrack}
        />
      </PageWrapper>
    </ThemeProvider>
  );
};

const DiscographyScrollbarStyle = createGlobalStyle`
  html,
  body,
  #root {
    height: 100%;
    overflow: hidden;
  }

  #root > div {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }
`;

const PageWrapper = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text.primary};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ScrollableBody = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;

  scrollbar-width: auto;
  scrollbar-color: rgba(147, 112, 219, 0.45) #0d0d11;

  &::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  &::-webkit-scrollbar-track {
    background: #0d0d11;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(147, 112, 219, 0.35);
    border-radius: 999px;
    border: 2px solid #0d0d11;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(147, 112, 219, 0.72);
  }
`;

const ContentContainer = styled.main`
  flex-shrink: 0;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2.25rem 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @media (max-width: 768px) {
    padding: 1.5rem 16px;
    gap: 2.25rem;
  }
`;

const SectionBlock = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  scroll-margin-top: 16px;
`;

const EmptyState = styled.div`
  padding: 2.5rem;
  text-align: center;
  background: #15151c;
  border-radius: 8px;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  color: #9a9aa8;
  font-size: 0.92rem;
`;

export default DiscographyView;
