import React from "react";
import styled from "styled-components";
import {
  DiscographyExperience,
  DiscographyProject,
} from "../../interfaces/Discography";
import {
  GITHUB_PROFILE,
  GithubImage,
  GithubName,
  GithubSkills,
  GithubLink,
} from "../GithubCard";

interface ArtistHeroProps {
  activeProject: DiscographyProject;
  currentLabel?: DiscographyExperience;
  activeEraLabel: string;
  releaseCount: number;
  labelCount: number;
  sessionCount: number;
  onShuffleTrack: () => void;
  onScrollToDiscography: () => void;
  onScrollToLabels: () => void;
  onScrollToSessions: () => void;
}

const ArtistHero: React.FC<ArtistHeroProps> = ({
  activeProject,
  currentLabel,
  activeEraLabel,
  releaseCount,
  labelCount,
  sessionCount,
  onShuffleTrack,
  onScrollToDiscography,
  onScrollToLabels,
  onScrollToSessions,
}) => {
  return (
    <ArtistHeroSection>
      <HeroBackdrop />
      <HeroInner>
        <ArtworkColumn>
          <VinylSleeve onClick={onShuffleTrack} title="트랙 셔플">
            <VinylDisc>
              <VinylGroove />
              <VinylCenterLabel />
            </VinylDisc>
            <ArtistAvatar
              src={GITHUB_PROFILE.avatarUrl}
              alt="Github Profile"
              loading="lazy"
            />
          </VinylSleeve>
        </ArtworkColumn>

        <HeroMetaColumn>
          <BadgeRow>
            <VerifiedBadge>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 12L11 14L15 10M12 3L14.5 5.2L17.8 4.8L18.8 8L21.7 9.7L20.8 12.9L22.2 15.9L19.6 18L19.1 21.3L15.8 21.4L13.5 23.8L10.5 22.3L7.2 22.8L5.6 19.9L2.4 19L3 15.7L1.2 12.9L3.4 10.4L3.4 7.1L6.6 6.1L8.5 3.4L12 3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                VERIFIED ARTIST · {GITHUB_PROFILE.role.toUpperCase()}
              </span>
            </VerifiedBadge>
            {currentLabel && (
              <LabelTag>
                <LiveDot />
                <span>{currentLabel.company}</span>
              </LabelTag>
            )}
          </BadgeRow>

          <ArtistTitle title={GITHUB_PROFILE.name}>
            {GITHUB_PROFILE.name}
          </ArtistTitle>
          <ArtistHeadline title={GITHUB_PROFILE.skills}>
            {GITHUB_PROFILE.skills}
          </ArtistHeadline>

          <StatsBar>
            <StatItem>
              <StatValue>{activeEraLabel}</StatValue>
              <StatLabel>ACTIVE ERA</StatLabel>
            </StatItem>
            <StatDivider />
            <StatButton
              type="button"
              onClick={onScrollToDiscography}
              title="디스코그래피로 이동"
            >
              <StatValue>{releaseCount}</StatValue>
              <StatLabel>RELEASES</StatLabel>
            </StatButton>
            <StatDivider />
            <StatButton
              type="button"
              onClick={onScrollToLabels}
              title="경력으로 이동"
            >
              <StatValue>{labelCount}</StatValue>
              <StatLabel>LABELS</StatLabel>
            </StatButton>
            <StatDivider />
            <StatButton
              type="button"
              onClick={onScrollToSessions}
              title="참여 교육으로 이동"
            >
              <StatValue>{sessionCount}</StatValue>
              <StatLabel>SESSIONS</StatLabel>
            </StatButton>
          </StatsBar>

          <HeroActionRow>
            <PrimaryPlayButton
              href={activeProject.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Play · ${activeProject.title}`}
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
              <PlayButtonText>Play · {activeProject.title}</PlayButtonText>
            </PrimaryPlayButton>

            <SecondaryButton type="button" onClick={onShuffleTrack}>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="16 3 21 3 21 8" />
                <line x1="4" y1="20" x2="21" y2="3" />
                <polyline points="21 16 21 21 16 21" />
                <line x1="15" y1="15" x2="21" y2="21" />
                <line x1="4" y1="4" x2="9" y2="9" />
              </svg>
              <span>Shuffle Track</span>
            </SecondaryButton>

            <ExternalProfileLink
              href={GITHUB_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={GITHUB_PROFILE.githubLabel}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0.3C5.37 0.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58C20.56 22.1 24 17.6 24 12.3 24 5.67 18.63 0.3 12 0.3z" />
              </svg>
              <span>{GITHUB_PROFILE.githubLabel}</span>
            </ExternalProfileLink>
          </HeroActionRow>
        </HeroMetaColumn>
      </HeroInner>
    </ArtistHeroSection>
  );
};

const ArtistAvatar = styled(GithubImage)`
  position: relative;
  z-index: 2;
  width: 190px;
  height: 190px;
  border-radius: 8px;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background-color: #18181f;

  @media (max-width: 768px) {
    width: 156px;
    height: 156px;
  }
`;

const ArtistTitle = styled(GithubName)`
  font-size: clamp(2.25rem, 4.5vw, 3.6rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 2.3rem;
  }
`;

const ArtistHeadline = styled(GithubSkills)`
  font-size: 1.02rem;
  color: #b7b7c8;
  font-weight: 500;
`;

const ExternalProfileLink = styled(GithubLink)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0;
  color: #cfcfe0;
  font-size: 0.86rem;
  font-weight: 600;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: #ffffff;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ArtistHeroSection = styled.section`
  flex-shrink: 0;
  position: relative;
  width: 100%;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: linear-gradient(165deg, #271b42 0%, #14121e 55%, #0d0d11 100%);
`;

const HeroBackdrop = styled.div`
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
      circle at 18% 25%,
      rgba(147, 112, 219, 0.28) 0%,
      transparent 48%
    ),
    radial-gradient(
      circle at 82% 10%,
      rgba(112, 119, 161, 0.16) 0%,
      transparent 42%
    );
  pointer-events: none;
`;

const HeroInner = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.75rem 20px 2.5rem;
  display: flex;
  align-items: flex-end;
  gap: 2.5rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2rem 16px 1.75rem;
    gap: 1.5rem;
  }
`;

const ArtworkColumn = styled.div`
  flex-shrink: 0;
`;

const VinylSleeve = styled.div`
  position: relative;
  width: 190px;
  height: 190px;
  padding-right: 26px;
  cursor: pointer;
  user-select: none;

  &:hover > div:first-child {
    transform: translateX(18px) rotate(25deg);
  }

  @media (max-width: 768px) {
    width: 156px;
    height: 156px;
    padding-right: 20px;
  }
`;

const VinylDisc = styled.div`
  position: absolute;
  top: 7px;
  right: 0;
  width: 176px;
  height: 176px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #1e1e26 0%,
    #0f0f13 38%,
    #1b1b22 40%,
    #0c0c10 70%,
    #1c1c24 72%,
    #0a0a0d 100%
  );
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 768px) {
    width: 142px;
    height: 142px;
  }
`;

const VinylGroove = styled.div`
  position: absolute;
  inset: 16px;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.08);
`;

const VinylCenterLabel = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: radial-gradient(circle, #0d0d11 22%, #9370db 24%, #6a4cad 100%);
  border: 2px solid rgba(255, 255, 255, 0.2);
`;

const HeroMetaColumn = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  @media (max-width: 768px) {
    align-items: center;
    width: 100%;
  }
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const VerifiedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  color: #c6b4f7;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
`;

const LabelTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.74rem;
  color: #e2e2ec;
`;

const LiveDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #34d399;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.8);
`;

const StatsBar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 0.25rem;
  padding: 0.55rem 0;

  @media (max-width: 768px) {
    justify-content: center;
    gap: 0.75rem;
  }
`;

const StatItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
`;

const StatButton = styled.button`
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  background: transparent;
  border: none;
  padding: 0.15rem 0.35rem;
  margin: -0.15rem -0.35rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: rgba(147, 112, 219, 0.18);
  }
`;

const StatValue = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
`;

const StatLabel = styled.span`
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: #8e8ea0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
`;

const StatDivider = styled.span`
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.25);
`;

const HeroActionRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.4rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryPlayButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 240px;
  height: 40px;
  box-sizing: border-box;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
  line-height: 1;
  padding: 0 1.1rem;
  border-radius: 999px;
  transition: background-color 0.2s ease, transform 0.15s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background-color: #a383e8;
    transform: translateY(-1px);
  }
`;

const PlayButtonText = styled.span`
  line-height: 20px;
  height: 20px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(255, 255, 255, 0.08);
  color: #f3f3f7;
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-weight: 600;
  font-size: 0.86rem;
  padding: 0.62rem 1.05rem;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

export default ArtistHero;
