import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, FieldLabel } from "@/components/ui/field";

type DropdownProps = {
    data: {
        value: string | null,
        label: string
    }[]
    selectedValue: string | null,
    onChange: (value: string | null) => void
    label: string
    placeholder: string
}

export default function Dropdown({ data, selectedValue, onChange, label, placeholder }: DropdownProps) {
    data = [
        { value: null, label: `Select ${label}` },
        ...data
    ]

    return (
        <Field>
            <FieldLabel>{label}</FieldLabel>
            <Select
                items={data}
                value={selectedValue}
                onValueChange={onChange}>
                <SelectTrigger>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {data.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {/* <Select
                value={selectedValue ?? ""}
                onValueChange={onChange}>
                <SelectTrigger className="w-full max-w-48">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {data.map((item) => (
                        <SelectItem
                            key={item.value}
                            value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select> */}
        </Field>
    )
}