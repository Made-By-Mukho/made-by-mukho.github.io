import React from "react";
import styled, { css } from "styled-components";
import { GITHUB_PROFILE } from "../GithubCard";
import AboutSection, {
  AboutSectionTitle,
  AboutCard,
  AboutParagraph,
} from "../AboutSection";
import ExperienceSection, {
  ExperienceSectionTitle,
  ExperienceGrid,
  ExperienceCard,
  ExperienceCardHeader,
  CompanyLogo,
  CompanyName,
  ExperiencePeriod,
  ExperienceRole,
  ExperienceDescription,
  ExperienceDescriptionItem,
} from "../ExperienceSection";
import AcademicSection, {
  AcademicSectionTitle,
  AcademicCard,
  LogoWrapper,
  UniversityName,
  AcademicPeriod,
  Major,
  AcademicDescription,
} from "../AcademicSection";
import EducationSection, {
  EducationSectionTitle,
  EducationGrid,
  EducationCard,
  EducationCardHeader,
  EducationTitle,
  Institution,
  EducationPeriod,
  EducationDescription,
} from "../EducationSection";
import Footer, { FooterText } from "../Footer";

interface InheritedSectionsProps {
  eraLabel: string;
  totalReleases: number;
  labelsSectionRef: React.RefObject<HTMLDivElement | null>;
  sessionsSectionRef: React.RefObject<HTMLDivElement | null>;
}

const InheritedSections: React.FC<InheritedSectionsProps> = ({
  eraLabel,
  totalReleases,
  labelsSectionRef,
  sessionsSectionRef,
}) => {
  return (
    <>
      {/* 2. ARTIST BIO (Directly inherits and reuses <AboutSection />) */}
      <BioLayout>
        <InheritedAboutSection />
        <SpecSheetCard>
          <SpecSheetTitle>ARTIST PRESS KIT</SpecSheetTitle>
          <SpecList>
            <SpecRow>
              <SpecKey>ARTIST</SpecKey>
              <SpecVal>{GITHUB_PROFILE.name} (@mukhoplus)</SpecVal>
            </SpecRow>
            <SpecRow>
              <SpecKey>ROLE</SpecKey>
              <SpecVal>{GITHUB_PROFILE.role}</SpecVal>
            </SpecRow>
            <SpecRow>
              <SpecKey>MAIN INSTRUMENTS</SpecKey>
              <SpecVal>{GITHUB_PROFILE.skills}</SpecVal>
            </SpecRow>
            <SpecRow>
              <SpecKey>DISCOGRAPHY</SpecKey>
              <SpecVal>
                {eraLabel} · {totalReleases} Releases
              </SpecVal>
            </SpecRow>
          </SpecList>
        </SpecSheetCard>
      </BioLayout>

      {/* 3. LABEL HISTORY & CREDITS (Directly inherits and reuses <ExperienceSection />) */}
      <ScrollAnchor ref={labelsSectionRef}>
        <InheritedExperienceSection />
      </ScrollAnchor>

      {/* 4. ALMA MATER & STUDIO SESSIONS (Directly inherits and reuses <AcademicSection /> & <EducationSection />) */}
      <DualColumnGrid>
        <InheritedAcademicSection />
        <ScrollAnchor ref={sessionsSectionRef}>
          <InheritedEducationSection />
        </ScrollAnchor>
      </DualColumnGrid>
    </>
  );
};

const sectionEyebrowMixin = (label: string) => css`
  &::before {
    content: "${label}";
    display: block;
    font-size: 0.7rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
      monospace;
    font-weight: 500;
    letter-spacing: 0.12em;
    color: #a88beb;
    margin-bottom: 0.25rem;
  }
`;

export const InheritedAboutSection = styled(AboutSection)`
  margin-bottom: 0;
  display: flex;
  flex-direction: column;

  ${AboutSectionTitle} {
    margin: 0 0 1rem 0;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    ${sectionEyebrowMixin("LINER NOTES · ARTIST BIOGRAPHY")}
  }

  ${AboutCard} {
    flex: 1;
    background: #15151d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 1.75rem;
    box-shadow: none;
  }

  ${AboutParagraph} {
    font-size: 0.98rem;
    line-height: 1.75;
    color: #d6d6e2;
  }
`;

export const InheritedExperienceSection = styled(ExperienceSection)`
  margin-bottom: 0;

  ${ExperienceSectionTitle} {
    margin: 0 0 1.25rem 0;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    ${sectionEyebrowMixin("RECORD LABELS · CAREER CREDITS")}
  }

  ${ExperienceGrid} {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 1.25rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  ${ExperienceCard} {
    background: #15151d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: none;

    &:first-child {
      border-color: rgba(147, 112, 219, 0.48);
    }
  }

  ${ExperienceCardHeader} {
    margin-bottom: 0.4rem;

    @media (max-width: 768px) {
      gap: 0.4rem;
    }
  }

  ${CompanyLogo} {
    width: 36px;
    height: 36px;
    border-radius: 6px;
  }

  ${CompanyName} {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
  }

  ${ExperiencePeriod} {
    font-size: 0.78rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
      monospace;
    color: #d8c9ff;
    background: rgba(147, 112, 219, 0.18);
    border: 1px solid rgba(147, 112, 219, 0.38);
    padding: 0.22rem 0.55rem;
    border-radius: 4px;
  }

  ${ExperienceRole} {
    color: #bdbdd0;
    font-size: 0.95rem;
    font-weight: 600;
    margin-bottom: 0.85rem;
    padding-bottom: 0.65rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  ${ExperienceDescription} {
    padding-left: 1.1rem;
  }

  ${ExperienceDescriptionItem} {
    color: #cfcfe0;
    font-size: 0.88rem;
    line-height: 1.55;
  }
`;

export const InheritedAcademicSection = styled(AcademicSection)`
  margin-bottom: 0;

  ${AcademicSectionTitle} {
    margin: 0 0 1.25rem 0;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    ${sectionEyebrowMixin("ORIGIN & ALMA MATER")}
  }

  ${AcademicCard} {
    background: #15151d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 1.4rem;
    box-shadow: none;
  }

  ${LogoWrapper} {
    width: 64px;
    height: 64px;
    border-radius: 8px;
    background: #ffffff;
    padding: 4px;
    box-sizing: border-box;
    overflow: hidden;
  }

  ${UniversityName} {
    color: #ffffff;
    font-size: 1.15rem;
    font-weight: 700;
  }

  ${AcademicPeriod} {
    font-size: 0.78rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
      monospace;
    color: #8a8a9e;
  }

  ${Major} {
    color: #bdbdd0;
    font-size: 0.92rem;
    margin-bottom: 0.75rem;
  }

  ${AcademicDescription} {
    margin: 0;
    background: rgba(147, 112, 219, 0.12);
    border: 1px solid rgba(147, 112, 219, 0.3);
    border-radius: 6px;
    padding: 0.65rem 0.85rem;
    font-size: 0.86rem;
    color: #ececf4;

    &::before {
      content: "HONOR / AWARD";
      display: block;
      font-size: 0.64rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
        monospace;
      letter-spacing: 0.08em;
      color: #c1a8fa;
      margin-bottom: 0.2rem;
    }
  }
`;

export const InheritedEducationSection = styled(EducationSection)`
  margin-bottom: 0;

  ${EducationSectionTitle} {
    margin: 0 0 1.25rem 0;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    ${sectionEyebrowMixin("STUDIO SESSIONS & TRAINING")}
  }

  ${EducationGrid} {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  ${EducationCard} {
    background: #15151d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 1.15rem 1.3rem;
    box-shadow: none;
  }

  ${EducationCardHeader} {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    column-gap: 0.5rem;
    row-gap: 0.25rem;
    margin-bottom: 0.25rem;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  ${EducationTitle} {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #ffffff;
  }

  ${Institution} {
    font-size: 0.8rem;
    color: #b79cf7;
    font-weight: 600;
  }

  ${EducationPeriod} {
    font-size: 0.76rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
      monospace;
    color: #8a8a9e;
    margin-bottom: 0.5rem;
  }

  ${EducationDescription} {
    font-size: 0.86rem;
    color: #b4b4c6;
    line-height: 1.5;
  }
`;

export const InheritedFooter = styled(Footer)`
  flex-shrink: 0;
  margin-top: auto;
  padding: 2rem 1.5rem;
  background-color: #09090c;
  border-top: 1px solid rgba(255, 255, 255, 0.07);

  ${FooterText} {
    font-size: 0.86rem;
    color: #8a8a9e;
  }
`;

const ScrollAnchor = styled.div`
  scroll-margin-top: 16px;
`;

const BioLayout = styled.div`
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 1.25rem;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const SpecSheetCard = styled.div`
  background: #13131a;
  border: 1px solid rgba(147, 112, 219, 0.25);
  border-radius: 8px;
  padding: 1.4rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.85rem;
  margin-top: 3.35rem;

  @media (max-width: 860px) {
    margin-top: 0;
  }
`;

const SpecSheetTitle = styled.div`
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  letter-spacing: 0.12em;
  color: #b79cf7;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 0.5rem;
`;

const SpecList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const SpecRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

const SpecKey = styled.span`
  font-size: 0.68rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #7f7f92;
`;

const SpecVal = styled.span`
  font-size: 0.88rem;
  font-weight: 600;
  color: #ededf4;
`;

const DualColumnGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 1.75rem;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`;

export default InheritedSections;
