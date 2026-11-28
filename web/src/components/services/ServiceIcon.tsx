import {
  IconJobEngineer,
  IconJobQuality,
  IconJobSales,
  IconJobTechnician,
  IconJobWarehouse,
  IconJobWorkers,
  type IconProps,
} from "@/components/icons";
import type { ServiceIcon as Kind } from "@/config/services";

// Job icons from the Figma careers page, mapped to Lisam's services.
const icons: Record<Kind, (p: IconProps) => React.ReactElement> = {
  engineer: IconJobEngineer,
  technician: IconJobTechnician,
  workers: IconJobWorkers,
  quality: IconJobQuality,
  warehouse: IconJobWarehouse,
  sales: IconJobSales,
};

export function ServiceIcon({ kind, className }: { kind: Kind; className?: string }) {
  const Icon = icons[kind];
  return <Icon className={className} />;
}
