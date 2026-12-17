"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFont } from "@/context/font-context";
import { useTheme } from "@/context/theme-context";
import { fontLabels, fonts } from "@/config/fonts";
import { cn } from "@/lib/utils";
import { UpdatePreferenceInput, updatePreferenceInputSchema } from "../api/update-preference";

const themeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

function ThemePreview({ variant, className }: { variant: "light" | "dark"; className?: string }) {
  const surface = variant === "dark" ? "bg-slate-800" : "bg-white";
  const line = variant === "dark" ? "bg-slate-400" : "bg-[#ecedef]";

  return (
    <div
      className={cn(
        "space-y-2 rounded-sm p-2",
        variant === "dark" ? "bg-slate-950" : "bg-[#ecedef]",
        className
      )}
    >
      <div className={cn("space-y-2 rounded-md p-2 shadow-xs", surface)}>
        <div className={cn("h-2 w-4/5 rounded-lg", line)} />
        <div className={cn("h-2 w-full rounded-lg", line)} />
      </div>
      {[0, 1].map((row) => (
        <div key={row} className={cn("flex items-center gap-2 rounded-md p-2 shadow-xs", surface)}>
          <div className={cn("size-4 shrink-0 rounded-full", line)} />
          <div className={cn("h-2 w-full rounded-lg", line)} />
        </div>
      ))}
    </div>
  );
}

export default function PreferenceForm() {
  const { font, setFont } = useFont();
  const { theme, setTheme } = useTheme();

  const form = useForm<UpdatePreferenceInput>({
    resolver: zodResolver(updatePreferenceInputSchema),
    // Unlike defaultValues, `values` follows the providers once they load the saved preferences
    // after hydration; keepDirtyValues preserves any field the user has already changed
    values: { font, theme },
    resetOptions: { keepDirtyValues: true },
  });

  function onSubmit(payload: UpdatePreferenceInput) {
    setFont(payload.font);
    setTheme(payload.theme);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="font"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Font</FormLabel>
              {/* Radix emits "" when the value changes before its options mount (here, when the
                  saved font loads after hydration); ignore it so the form keeps the real value */}
              <Select onValueChange={(value) => value && field.onChange(value)} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-fit">
                    <SelectValue placeholder="Select font" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {fonts.map((font) => (
                    <SelectItem key={font} value={font}>
                      {fontLabels[font]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>Set the font you want to use in the dashboard.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="theme"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel>Theme</FormLabel>
              <FormDescription>Select the theme for the dashboard.</FormDescription>
              <FormMessage />
              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                className="grid max-w-2xl grid-cols-3 gap-2 md:gap-8 pt-2"
              >
                {themeOptions.map(({ value, label }) => (
                  <FormItem key={value}>
                    <FormLabel className="[&:has([data-state=checked])>div]:border-primary flex-col">
                      <FormControl>
                        <RadioGroupItem value={value} className="sr-only" />
                      </FormControl>
                      <div className="border-muted hover:border-accent items-center rounded-md border-2 p-1 w-full">
                        {value === "system" ? (
                          <div className="grid grid-cols-2 overflow-hidden rounded-sm">
                            <ThemePreview variant="light" className="rounded-none" />
                            <ThemePreview variant="dark" className="rounded-none" />
                          </div>
                        ) : (
                          <ThemePreview variant={value} />
                        )}
                      </div>
                      <span className="block w-full p-2 text-center font-normal">{label}</span>
                    </FormLabel>
                  </FormItem>
                ))}
              </RadioGroup>
            </FormItem>
          )}
        />

        <Button type="submit">Update preferences</Button>
      </form>
    </Form>
  );
}
