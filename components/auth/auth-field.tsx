import React from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type AuthField =  React.ComponentProps<'input'> & {
    id: string;
    label: string;
    errors?: string[];
}

export function AuthField({id, label, errors, ...props}:AuthField ){
    const errorId = `${id}-error`;
    return (
        <div className="flex flex-col gap-2"> 
        <Label htmlFor={id} className="text-[13px] text-foreground-secondary">
            {label}
        </Label>
        <Input id={id} aria-invalid={errors ? true : undefined} aria-describedby={errors ? errorId : undefined} className="h-11 rounded-lg border-border px-3 text-sm" {...props}>
        {errors && (
            <p id={errorId} className="text-xs text-destructive-text">{errors[0]}</p>
        )}
        </Input>
        </div>
    )
}