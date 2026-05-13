"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function RadioGroup({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive>) {
  return (
    <RadioGroupPrimitive
      className={cn("grid gap-2", className as string)}
      {...props}
    />
  );
}

export function RadioGroupItem({
  className,
  ...props
}: ComponentProps<typeof Radio.Root>) {
  return (
    <Radio.Root
      className={cn(
        "border-primary text-primary ring-offset-background focus-visible:ring-ring aspect-square h-4 w-4 rounded-full border focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
        className as string,
      )}
      {...props}
    >
      <Radio.Indicator className="flex items-center justify-center">
        <span className="bg-primary h-2 w-2 rounded-full" />
      </Radio.Indicator>
    </Radio.Root>
  );
}
