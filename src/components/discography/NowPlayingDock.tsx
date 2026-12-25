import React from "react";
import styled from "styled-components";
import {
  RELEASE_GRADE_COLORS,
  formatTwoDigits,
} from "../../data/Discography";
import { DiscographyProject } from "../../interfaces/Discography";
import { ProjectLink } from "../ProjectSection";
import { ReleaseGradeInlineTag } from "./AlbumTimeline";

interface NowPlayingDockProps {
  activeProject: DiscographyProject;
  totalReleases: number;
  onSelectPrevTrack: () => void;
  onSelectNextTrack: () => void;
}

const NowPlayingDock: React.FC<NowPlayingDockProps> = ({
  activeProject,
  totalReleases,
  onSelectPrevTrack,
  onSelectNextTrack,
}) => {
  return (
    <NowPlayingDockContainer aria-label="현재 선택된 프로젝트 플레이어">
      <NowPlayingInner>
        <DockTrackInfo>
          <DockArtwork
            src={activeProject.imageUrl}
            alt={activeProject.title}
          />
          <DockTextGroup>
            <DockStatusRow>
              <ReleaseGradeInlineTag
                $gradeColor={RELEASE_GRADE_COLORS[activeProject.releaseGrade]}
              >
                {activeProject.releaseGrade}
              </ReleaseGradeInlineTag>
              <DockCatalogTag>
                {activeProject.releaseYear} · #{activeProject.releaseNumber}
              </DockCatalogTag>
            </DockStatusRow>
            <DockTitle title={activeProject.title}>
              {activeProject.title}
            </DockTitle>
            <DockDescription title={activeProject.description}>
              {activeProject.description}
            </DockDescription>
          </DockTextGroup>
        </DockTrackInfo>

        <DockTransportControls>
          <TransportIconBtn
            type="button"
            onClick={onSelectPrevTrack}
            aria-label="이전 트랙"
            title="이전 프로젝트"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </TransportIconBtn>

          <DockMainOpenLink
            href={activeProject.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
            <span>프로젝트 보기</span>
          </DockMainOpenLink>

          <TransportIconBtn
            type="button"
            onClick={onSelectNextTrack}
            aria-label="다음 트랙"
            title="다음 프로젝트"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </TransportIconBtn>
        </DockTransportControls>

        <DockRightActions>
          <DockGithubBtn
            href={activeProject.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </DockGithubBtn>
          <DockCounter>
            {activeProject.trackNumber} / {formatTwoDigits(totalReleases)}
          </DockCounter>
        </DockRightActions>
      </NowPlayingInner>
    </NowPlayingDockContainer>
  );
};

const NowPlayingDockContainer = styled.aside`
  flex-shrink: 0;
  width: 100%;
  z-index: 95;
  background: rgba(18, 18, 24, 0.95);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(147, 112, 219, 0.35);
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.5);
`;

const NowPlayingInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.65rem 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 0.55rem 12px;
    gap: 0.65rem;
  }
`;

const DockTrackInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  flex: 1;
`;

const DockArtwork = styled.img`
  width: 46px;
  height: 46px;
  border-radius: 5px;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.14);
  flex-shrink: 0;

  @media (max-width: 560px) {
    width: 40px;
    height: 40px;
  }
`;

const DockTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  min-width: 0;
`;

const DockStatusRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

const DockCatalogTag = styled.span`
  font-size: 0.66rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #9696aa;

  @media (max-width: 560px) {
    display: none;
  }
`;

const DockTitle = styled.div`
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 20px;
  height: 20px;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DockDescription = styled.div`
  font-size: 0.76rem;
  line-height: 18px;
  height: 18px;
  color: #9d9db0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 680px) {
    display: none;
  }
`;

const DockTransportControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const TransportIconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e2e2ec;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff;
  }

  @media (max-width: 480px) {
    width: 28px;
    height: 28px;
  }
`;

const DockMainOpenLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  white-space: nowrap;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: #a686ed;
  }
`;

const DockRightActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  flex-shrink: 0;

  @media (max-width: 680px) {
    display: none;
  }
`;

const DockGithubBtn = styled(ProjectLink)`
  font-size: 0.78rem;
  font-weight: 600;
  color: #cfcfe0;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  padding: 0.38rem 0.75rem;
  border-radius: 6px;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.32);
  }
`;

const DockCounter = styled.span`
  font-size: 0.74rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #828296;
  font-variant-numeric: tabular-nums;
`;

export default NowPlayingDock;
