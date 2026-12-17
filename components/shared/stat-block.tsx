import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type StatItem = {
  label: string;
  value: string | number;
  description?: React.ReactNode;
  Icon?: React.ElementType;
};

export function StatBlock({
  data,
  children,
  ...props
}: { data: StatItem[] } & React.ComponentProps<"div">) {
  return (
    <div {...props} className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", props.className)}>
      {data.map(({ label, description, value, Icon }) => (
        <Card className="gap-3 md:gap-4" key={label}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
            {Icon && (
              <span className="grid size-8 place-items-center rounded-md bg-accent text-primary">
                <Icon className="size-4" />
              </span>
            )}
          </CardHeader>

          <CardContent className="space-y-1">
            <p className="font-display text-2xl font-extrabold md:text-[1.75rem]">{value}</p>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
