"use client";

import * as React from "react";
import { es } from "react-day-picker/locale";

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group";
import { Clock2Icon } from "lucide-react";
import { Combobox } from "./ui/combobox";
import { ExampleCombobox } from "./combobox";

export function CalendarBookedDates() {
    const [date, setDate] = React.useState<Date | undefined>(
        new Date(new Date().getFullYear(), 1, 3),
    );
    const bookedDates = Array.from(
        { length: 15 },
        (_, i) => new Date(new Date().getFullYear()),
    );

    return (
        <Card className="mx-auto p-0">
            <CardContent className="p-0">
                <Calendar
                    mode="single"
                    className="w-full"
                    defaultMonth={date}
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date.getDay() === 0}
                    modifiers={{
                        booked: bookedDates,
                    }}
                    modifiersClassNames={{
                        booked: "[&>button]:line-through opacity-100",
                    }}
                />
            </CardContent>
            <CardFooter className="border-t bg-card">
                <FieldGroup>
                    <Field>
                        <FieldLabel htmlFor="time-from">Horário</FieldLabel>
                        <ExampleCombobox />
                    </Field>
                </FieldGroup>
            </CardFooter>
        </Card>
    );
}
