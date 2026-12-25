import React from "react";
import styled from "styled-components";
import { RELEASE_GRADE_COLORS } from "../../data/Discography";
import {
  DiscographyProject,
  DiscographyYearGroup,
} from "../../interfaces/Discography";
import {
  ProjectGrid,
  ProjectCard,
  ProjectImage,
  ProjectInfo,
  ProjectTitle,
  ProjectDescription,
  LinkContainer,
  ProjectLink,
} from "../ProjectSection";

interface AlbumTimelineProps {
  yearGroups: DiscographyYearGroup[];
  activeProjectId: number;
  onSelectProject: (project: DiscographyProject) => void;
}

const AlbumTimeline: React.FC<AlbumTimelineProps> = ({
  yearGroups,
  activeProjectId,
  onSelectProject,
}) => {
  return (
    <YearTimelineStack>
      {yearGroups.map((group) => (
        <YearGroupSection key={group.year}>
          <YearGroupHeader>
            <YearBadgeTitle>{group.year}</YearBadgeTitle>
            <YearReleaseLine />
            <YearReleaseSummary>
              {group.year}년 발매: {group.releases.length}개
            </YearReleaseSummary>
          </YearGroupHeader>

          <AlbumGrid>
            {group.releases.map((project) => {
              const isSelected = activeProjectId === project.id;
              const gradeColor = RELEASE_GRADE_COLORS[project.releaseGrade];

              return (
                <AlbumCard
                  key={project.id}
                  $selected={isSelected}
                  $accentColor={gradeColor}
                  onClick={() => onSelectProject(project)}
                >
                  <SleeveFrame>
                    <SleeveImage
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                    />
                    <SleeveOverlay $selected={isSelected}>
                      <SleevePlayLink
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title={`${project.title} 프로젝트 보기`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      </SleevePlayLink>
                    </SleeveOverlay>
                  </SleeveFrame>

                  <AlbumMeta>
                    <AlbumMetaHeader>
                      <ReleaseGradeInlineTag $gradeColor={gradeColor}>
                        {project.releaseGrade}
                      </ReleaseGradeInlineTag>
                      <ReleaseYearText>{project.releaseYear}</ReleaseYearText>
                    </AlbumMetaHeader>
                    <TitleBadgeRow>
                      {project.isTitle && <TitleBadge>TITLE</TitleBadge>}
                      <AlbumTitle title={project.title}>
                        {project.title}
                      </AlbumTitle>
                      {project.isHot && <HotBadge>HOT</HotBadge>}
                    </TitleBadgeRow>
                    <AlbumDesc title={project.description}>
                      {project.description}
                    </AlbumDesc>
                    <AlbumActionLinks onClick={(e) => e.stopPropagation()}>
                      <ActionLinkPill
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        프로젝트 보기
                      </ActionLinkPill>
                      <ActionLinkGhost
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </ActionLinkGhost>
                    </AlbumActionLinks>
                  </AlbumMeta>
                </AlbumCard>
              );
            })}
          </AlbumGrid>
        </YearGroupSection>
      ))}
    </YearTimelineStack>
  );
};

const AlbumGrid = styled(ProjectGrid)`
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.25rem;

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const AlbumCard = styled(ProjectCard)<{
  $selected: boolean;
  $accentColor: string;
}>`
  background: ${({ $selected }) => ($selected ? "#1e1b2e" : "#15151c")};
  border: 1px solid
    ${({ $selected, $accentColor }) =>
      $selected ? $accentColor : "rgba(255, 255, 255, 0.08)"};
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  cursor: pointer;
  box-shadow: none;

  &:hover {
    transform: translateY(-3px);
    background: #1b1a27;
    border-color: ${({ $accentColor }) => $accentColor};
    box-shadow: none;
  }
`;

const SleeveImage = styled(ProjectImage)`
  height: 100%;
  display: block;
`;

const AlbumMeta = styled(ProjectInfo)`
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
`;

const AlbumTitle = styled(ProjectTitle)`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const TitleBadgeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
`;

export const TitleBadge = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: #ffb81c;
  border: 1px solid #ffb81c;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  padding: 1px 7px;
  border-radius: 999px;
  line-height: 1.3;
`;

export const HotBadge = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #a50034;
  color: #ffffff;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  padding: 2px 7px;
  border-radius: 999px;
  line-height: 1.3;
`;

const AlbumDesc = styled(ProjectDescription)`
  margin: 0;
  font-size: 0.84rem;
  color: #a6a6ba;
  line-height: 1.45;
  flex: 1;
`;

const AlbumActionLinks = styled(LinkContainer)`
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.45rem;
`;

const ActionLinkPill = styled(ProjectLink)`
  flex: 1;
  text-align: center;
  font-size: 0.76rem;
  font-weight: 600;
  color: #ffffff;
  background: rgba(147, 112, 219, 0.24);
  border: 1px solid rgba(147, 112, 219, 0.48);
  padding: 0.36rem 0.5rem;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }
`;

const ActionLinkGhost = styled(ProjectLink)`
  font-size: 0.76rem;
  font-weight: 600;
  color: #b8b8ca;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.36rem 0.6rem;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const YearTimelineStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
`;

const YearGroupSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const YearGroupHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;
`;

const YearBadgeTitle = styled.h3`
  margin: 0;
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
`;

const YearReleaseLine = styled.div`
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(147, 112, 219, 0.38) 0%,
    rgba(255, 255, 255, 0.06) 100%
  );
`;

const YearReleaseSummary = styled.span`
  font-size: 0.78rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #9e9eb2;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
`;

export const ReleaseGradeInlineTag = styled.span<{ $gradeColor: string }>`
  display: inline-flex;
  align-items: center;
  background-color: ${({ $gradeColor }) => $gradeColor};
  color: #ffffff;
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 2px 7px;
  border-radius: 4px;
  white-space: nowrap;
`;

const AlbumMetaHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ReleaseYearText = styled.span`
  font-size: 0.74rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #8a8a9e;
  font-variant-numeric: tabular-nums;
`;

const SleeveFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 6px;
  overflow: hidden;
  background: #0f0f14;
  border: 1px solid rgba(255, 255, 255, 0.07);
`;

const SleeveOverlay = styled.div<{ $selected: boolean }>`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 55%,
    rgba(10, 10, 14, 0.72) 100%
  );
  padding: 0.6rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  opacity: ${({ $selected }) => ($selected ? 1 : 0.94)};
`;

const SleevePlayLink = styled.a`
  align-self: flex-end;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
  transition: transform 0.15s ease, background-color 0.15s ease;

  &:hover {
    transform: scale(1.07);
    background-color: #a686ed;
  }
`;

export default AlbumTimeline;
