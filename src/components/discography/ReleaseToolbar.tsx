import React from "react";
import styled from "styled-components";
import { RELEASE_GRADE_COLORS } from "../../data/Discography";
import { ReleaseGrade } from "../../interfaces/Discography";
import { ProjectSectionTitle } from "../ProjectSection";

export type DiscographyViewMode = "combined" | "albums" | "tracklist";
export type GradeFilter = "ALL" | ReleaseGrade;

const RELEASE_GRADES: ReleaseGrade[] = [
  "Full Album",
  "EP",
  "Single",
  "Compilation",
];

interface ReleaseToolbarProps {
  eraLabel: string;
  totalReleases: number;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  viewMode: DiscographyViewMode;
  onViewModeChange: (mode: DiscographyViewMode) => void;
  gradeFilter: GradeFilter;
  onSelectAllGrades: () => void;
  onToggleGrade: (grade: ReleaseGrade) => void;
  countByGrade: (grade: ReleaseGrade) => number;
}

const ReleaseToolbar: React.FC<ReleaseToolbarProps> = ({
  eraLabel,
  totalReleases,
  searchQuery,
  onSearchQueryChange,
  viewMode,
  onViewModeChange,
  gradeFilter,
  onSelectAllGrades,
  onToggleGrade,
  countByGrade,
}) => {
  return (
    <>
      <SectionHeaderBar>
        <SectionTitleGroup>
          <SectionHeading>
            디스코그래피{" "}
            <SectionSubCount>
              {eraLabel} · {totalReleases} Releases
            </SectionSubCount>
          </SectionHeading>
        </SectionTitleGroup>

        <ControlsToolbar>
          <SearchInputWrapper>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <SearchInput
              id="discography-search"
              name="discographySearch"
              type="text"
              placeholder="연도, 제목, 설명 검색..."
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              aria-label="디스코그래피 트랙 검색"
            />
            {searchQuery && (
              <ClearSearchBtn
                type="button"
                onClick={() => onSearchQueryChange("")}
                aria-label="검색어 지우기"
              >
                ×
              </ClearSearchBtn>
            )}
          </SearchInputWrapper>

          <ViewSwitcher role="tablist" aria-label="디스코그래피 보기 방식">
            <ViewTab
              type="button"
              role="tab"
              aria-selected={viewMode === "combined"}
              $active={viewMode === "combined"}
              onClick={() => onViewModeChange("combined")}
            >
              통합 뷰
            </ViewTab>
            <ViewTab
              type="button"
              role="tab"
              aria-selected={viewMode === "albums"}
              $active={viewMode === "albums"}
              onClick={() => onViewModeChange("albums")}
            >
              연도별 앨범
            </ViewTab>
            <ViewTab
              type="button"
              role="tab"
              aria-selected={viewMode === "tracklist"}
              $active={viewMode === "tracklist"}
              onClick={() => onViewModeChange("tracklist")}
            >
              트랙리스트
            </ViewTab>
          </ViewSwitcher>
        </ControlsToolbar>
      </SectionHeaderBar>

      {/* RELEASE GRADE FILTER BAR: Full Album(#8A7E80), EP(#FF890A), Single(#9370DB), Compilation(#03C75A) */}
      <GradeFilterRow aria-label="발매 등급 필터">
        <GradeFilterChip
          type="button"
          $active={gradeFilter === "ALL"}
          onClick={onSelectAllGrades}
        >
          <span>All Releases</span>
          <GradeCount>{totalReleases}</GradeCount>
        </GradeFilterChip>

        {RELEASE_GRADES.map((grade) => {
          const color = RELEASE_GRADE_COLORS[grade];
          const isActive = gradeFilter === grade;
          return (
            <GradeFilterChip
              key={grade}
              type="button"
              $active={isActive}
              $accentColor={color}
              onClick={() => onToggleGrade(grade)}
            >
              <GradeColorDot $color={color} />
              <span>{grade}</span>
              <GradeCount>{countByGrade(grade)}</GradeCount>
            </GradeFilterChip>
          );
        })}
      </GradeFilterRow>
    </>
  );
};

const SectionHeading = styled(ProjectSectionTitle)`
  margin: 0;
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.6rem;
`;

const SectionHeaderBar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const SectionTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const SectionEyebrow = styled.span`
  font-size: 0.7rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  letter-spacing: 0.12em;
  color: #a88beb;
`;

const SectionSubCount = styled.span`
  font-size: 0.92rem;
  font-weight: 600;
  color: #9e9eb2;
  font-variant-numeric: tabular-nums;
`;

const ControlsToolbar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  background: #17171f;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px;
  padding: 0 0.65rem;
  color: #8e8ea0;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }

  @media (max-width: 600px) {
    flex: 1;
  }
`;

const SearchInput = styled.input`
  background: transparent;
  border: none;
  color: #f3f3f7;
  font-size: 0.82rem;
  padding: 0.45rem 0.45rem;
  width: 165px;
  outline: none;

  &::placeholder {
    color: #6f6f82;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const ClearSearchBtn = styled.button`
  background: none;
  border: none;
  color: #9a9aa8;
  font-size: 1rem;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;

  &:hover {
    color: #ffffff;
  }
`;

const ViewSwitcher = styled.div`
  display: inline-flex;
  background: #16161d;
  padding: 3px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const ViewTab = styled.button<{ $active: boolean }>`
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "transparent"};
  color: ${({ $active }) => ($active ? "#ffffff" : "#a0a0b2")};
  border: none;
  padding: 0.35rem 0.7rem;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    color: #ffffff;
  }
`;

const GradeFilterRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem;
`;

const GradeFilterChip = styled.button<{
  $active: boolean;
  $accentColor?: string;
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.38rem 0.8rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "#ffffff" : "#bdbdd0")};
  background-color: ${({ $active, $accentColor }) =>
    $active ? $accentColor ?? "#322b4d" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${({ $active, $accentColor }) =>
      $active
        ? $accentColor ?? "rgba(147, 112, 219, 0.7)"
        : "rgba(255, 255, 255, 0.12)"};
  transition: background-color 0.15s ease, border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    color: #ffffff;
    border-color: ${({ $accentColor }) =>
      $accentColor ?? "rgba(255, 255, 255, 0.35)"};
  }
`;

const GradeColorDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
  box-shadow: 0 0 6px ${({ $color }) => $color};
`;

const GradeCount = styled.span`
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  opacity: 0.85;
`;

export default ReleaseToolbar;
