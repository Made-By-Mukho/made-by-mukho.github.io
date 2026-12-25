import React from "react";
import styled, { css } from "styled-components";
import { RELEASE_GRADE_COLORS } from "../../data/Discography";
import { DiscographyProject } from "../../interfaces/Discography";
import { ProjectLink } from "../ProjectSection";
import {
  HotBadge,
  ReleaseGradeInlineTag,
  TitleBadge,
  TitleBadgeRow,
} from "./AlbumTimeline";

interface TracklistTableProps {
  projects: DiscographyProject[];
  activeProjectId: number;
  onSelectProject: (project: DiscographyProject) => void;
}

const TracklistTable: React.FC<TracklistTableProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
}) => {
  return (
    <SubSectionBlock>
      <SubSectionHeader>
        <SubSectionTitle>
          Complete Tracklist · 전체 릴리즈 트랙리스트 ({projects.length})
        </SubSectionTitle>
      </SubSectionHeader>

      <TracklistSurface>
        <TrackTableHeader>
          <ColNum>#</ColNum>
          <ColTitle>RELEASE TITLE</ColTitle>
          <ColGrade>GRADE</ColGrade>
          <ColYear>YEAR</ColYear>
          <ColNotes>DESCRIPTION</ColNotes>
          <ColActions>LINKS</ColActions>
        </TrackTableHeader>

        <TrackRowsContainer>
          {projects.map((project) => {
            const isSelected = activeProjectId === project.id;
            const gradeColor = RELEASE_GRADE_COLORS[project.releaseGrade];

            return (
              <TrackRow
                key={project.id}
                $selected={isSelected}
                onClick={() => onSelectProject(project)}
              >
                <ColNum>
                  {isSelected ? (
                    <PlayingIndicator aria-label="선택된 트랙">
                      <span />
                      <span />
                      <span />
                    </PlayingIndicator>
                  ) : (
                    <TrackIndexText>{project.releaseNumber}.</TrackIndexText>
                  )}
                </ColNum>

                <ColTitle>
                  <TrackThumb
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                  />
                  <TrackTitleBox>
                    <TitleBadgeRow>
                      {project.isTitle && <TitleBadge>TITLE</TitleBadge>}
                      <TrackName $selected={isSelected} title={project.title}>
                        {project.title}
                      </TrackName>
                      {project.isHot && <HotBadge>HOT</HotBadge>}
                    </TitleBadgeRow>
                    <MobileTrackMeta
                      title={`${project.releaseGrade} · ${project.releaseYear} · ${project.description}`}
                    >
                      <MobileOnlyGradeTag $gradeColor={gradeColor}>
                        {project.releaseGrade}
                      </MobileOnlyGradeTag>
                      <MobileTrackMetaText>
                        {project.releaseYear} · {project.description}
                      </MobileTrackMetaText>
                    </MobileTrackMeta>
                  </TrackTitleBox>
                </ColTitle>

                <ColGrade>
                  <ReleaseGradeTag $gradeColor={gradeColor}>
                    {project.releaseGrade}
                  </ReleaseGradeTag>
                </ColGrade>

                <ColYear>
                  <YearMonoText>{project.releaseYear}</YearMonoText>
                </ColYear>

                <ColNotes>
                  <TrackNoteText title={project.description}>
                    {project.description}
                  </TrackNoteText>
                </ColNotes>

                <ColActions onClick={(e) => e.stopPropagation()}>
                  <TrackLinkButton
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    프로젝트 보기
                  </TrackLinkButton>
                  <TrackGithubLink
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </TrackGithubLink>
                </ColActions>
              </TrackRow>
            );
          })}
        </TrackRowsContainer>
      </TracklistSurface>
    </SubSectionBlock>
  );
};

const ReleaseGradeTag = styled.span<{ $gradeColor: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $gradeColor }) => $gradeColor};
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 3px 8px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  white-space: nowrap;
`;

const SubSectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 0.75rem;
`;

const SubSectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SubSectionTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #dcdce6;
`;

export const TracklistHint = styled.span`
  font-size: 0.76rem;
  color: #7d7d90;
`;

const TracklistSurface = styled.div`
  background: #14141b;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  overflow: hidden;
`;

const trackGridTemplate = css`
  display: grid;
  grid-template-columns: 44px minmax(175px, 1.4fr) 104px 68px minmax(170px, 1.6fr) 175px;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 960px) {
    grid-template-columns: 38px minmax(160px, 1fr) 96px 160px;
  }

  @media (max-width: 768px) {
    grid-template-columns: 38px minmax(160px, 1fr) 96px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 32px 1fr;
    gap: 0.5rem;
  }
`;

const TrackTableHeader = styled.div`
  ${trackGridTemplate}
  padding: 0.65rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.7rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  letter-spacing: 0.08em;
  color: #7e7e92;
`;

const TrackRowsContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const TrackRow = styled.div<{ $selected: boolean }>`
  ${trackGridTemplate}
  padding: 0.6rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  background: ${({ $selected }) =>
    $selected ? "rgba(147, 112, 219, 0.15)" : "transparent"};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ $selected }) =>
      $selected ? "rgba(147, 112, 219, 0.22)" : "rgba(255, 255, 255, 0.04)"};
  }
`;

const ColNum = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
`;

const TrackIndexText = styled.span`
  font-size: 0.82rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 700;
  color: #9696aa;
`;

const PlayingIndicator = styled.div`
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 13px;

  span {
    width: 3px;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: 1px;
  }

  span:nth-child(1) {
    height: 60%;
  }
  span:nth-child(2) {
    height: 100%;
  }
  span:nth-child(3) {
    height: 75%;
  }
`;

const ColTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
`;

const TrackThumb = styled.img`
  width: 42px;
  height: 42px;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const TrackTitleBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  min-width: 0;
`;

const TrackName = styled.span<{ $selected: boolean }>`
  font-size: 0.92rem;
  font-weight: 700;
  color: ${({ $selected }) => ($selected ? "#cbb6ff" : "#f3f3f7")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MobileTrackMeta = styled.div`
  display: none;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.74rem;
  color: #9292a6;
  min-width: 0;

  @media (max-width: 960px) {
    display: flex;
  }
`;

const MobileOnlyGradeTag = styled(ReleaseGradeInlineTag)`
  display: none;
  flex-shrink: 0;

  @media (max-width: 600px) {
    display: inline-flex;
  }
`;

const MobileTrackMetaText = styled.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ColGrade = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 600px) {
    display: none;
  }
`;

const ColYear = styled.div`
  @media (max-width: 960px) {
    display: none;
  }
`;

const YearMonoText = styled.span`
  font-size: 0.8rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #9e9eb2;
  font-variant-numeric: tabular-nums;
`;

const ColNotes = styled.div`
  min-width: 0;

  @media (max-width: 960px) {
    display: none;
  }
`;

const TrackNoteText = styled.span`
  font-size: 0.85rem;
  color: #a5a5b8;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ColActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.45rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const TrackLinkButton = styled(ProjectLink)`
  font-size: 0.75rem;
  font-weight: 600;
  color: #ffffff;
  background: rgba(147, 112, 219, 0.26);
  border: 1px solid rgba(147, 112, 219, 0.5);
  padding: 0.32rem 0.6rem;
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }
`;

const TrackGithubLink = styled(ProjectLink)`
  font-size: 0.75rem;
  font-weight: 600;
  color: #b4b4c6;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.32rem 0.55rem;
  white-space: nowrap;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

export default TracklistTable;
