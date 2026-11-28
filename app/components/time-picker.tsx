"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type DateTimePickerProps = {
  label: string
  value?: Date
  onChange: (date: Date | undefined) => void
  disabled?: boolean
}

export default function DateTimePicker({
  label,
  value,
  onChange,
  disabled,
}: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false)
  const handleDateChange = (date?: Date) => {
    if (!date) {
      onChange(undefined)
      return
    }

    const newDate = new Date(date)

    // Preserve the selected time
    if (value) {
      newDate.setHours(
        value.getHours(),
        value.getMinutes(),
        0,
        0
      )
    }

    onChange(newDate)
  }

  const handleTimeChange = (time: string | null) => {
    if (!value || !time) return

    const [hours, minutes] = time.split(":").map(Number)

    const newDate = new Date(value)
    newDate.setHours(hours, minutes, 0, 0)

    onChange(newDate)
  }

  const formattedDate = value
    ? value.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
    : "เลือกวันที่"

  const formattedTime = value
    ? `${String(value.getHours()).padStart(2, "0")}:${String(value.getMinutes()).padStart(2, "0")}`
    : ""

const timeOptions = Array.from({ length: 24 }, (_, index) => {
  return `${String(index).padStart(2, "0")}:00`
})

  return (
    <FieldGroup className="mx-auto max-w-xs flex-row">
      <Field>
        <FieldLabel htmlFor="date-picker-optional">{label}</FieldLabel>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-optional"
                className="w-32 justify-between font-normal">
                {formattedDate}
                <ChevronDownIcon data-icon="inline-end" />
              </Button>} />
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={value}
              captionLayout="dropdown"
              defaultMonth={value}
              onSelect={handleDateChange}
            />
          </PopoverContent>
        </Popover>
      </Field>
      <Field className="flex flex-col justify-end w-32">
        <Select
          value={formattedTime}
          disabled={disabled}
          onValueChange={(value) => handleTimeChange(value)}
        >
          <SelectTrigger id="time-picker-optional">
            <SelectValue placeholder="เลือกเวลา" />
          </SelectTrigger>

          <SelectContent>
            {timeOptions.map((time) => (
              <SelectItem key={time} value={time}>
                {time}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </FieldGroup>
  )
}
