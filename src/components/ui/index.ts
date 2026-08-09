// Existing exports
export { Button } from "./button";
export type { ButtonProps } from "./button";

export { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./card";
export type { CardProps, CardContentProps, CardHeaderProps, CardTitleProps, CardDescriptionProps } from "./card";

export { Badge } from "./badge";
export type { BadgeProps } from "./badge";

export { Input } from "./input";
export type { InputProps } from "./input";

export { Textarea } from "./textarea";
export type { TextareaProps } from "./textarea";

export { Skeleton } from "./skeleton";
export type { SkeletonProps } from "./skeleton";

export { ErrorBoundary } from "./error-boundary";
export { Counter } from "./counter";
export type { CounterProps } from "./counter";

export { SectionTitle } from "./section-title";
export type { SectionTitleProps } from "./section-title";

export { SkillBar } from "./skill-bar";
export type { SkillBarProps } from "./skill-bar";

export { Spinner } from "./spinner";
export type { SpinnerProps } from "./spinner";

export { ScrollProgressBar } from "./scroll-progress";
export { ToastProvider, useToast } from "./toast";
export type { Toast, ToastType } from "./toast";

// NEW: Enhanced UI Components
export { StatCard } from "./stat-card";
export type { StatCardProps } from "./stat-card";

export { Skeleton as SkeletonLoading, CardSkeleton, StatGridSkeleton, ListSkeleton, TableSkeleton } from "./skeleton-loading";

export { Badge as BadgeStatus } from "./badge-status";
export type { BadgeProps as BadgeStatusProps } from "./badge-status";

export { EmptyState, EmptySkills, EmptyProjects, EmptyExperience, EmptyBlog, SearchEmpty, ErrorState, NoPermission } from "./empty-state-enhanced";
export type { EmptyStateProps } from "./empty-state-enhanced";

export { Timeline, SimpleTimeline } from "./timeline";
export type { TimelineItem } from "./timeline";

export { SkillsGrid, SkillStats } from "./skills-grid";
export type { SkillItem } from "./skills-grid";

export { DataTable, TableActions, TablePagination } from "./data-table";
export type { ColumnDef } from "./data-table";
