import { Snowflake, Fan, Droplet, Zap, HardHat, type LucideProps } from "lucide-react";
import type { ServiceId } from "@/lib/site";

const map = {
  climatisation: Snowflake,
  ventilation: Fan,
  plomberie: Droplet,
  electricite: Zap,
  construction: HardHat,
} satisfies Record<ServiceId, React.ComponentType<LucideProps>>;

export default function ServiceIcon({ id, ...props }: { id: ServiceId } & LucideProps) {
  const Icon = map[id];
  return <Icon {...props} />;
}
