import { Button } from "@/components/ui/button"
import {
    Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

type SuccessDialogProps = {
    title: string
    description?: string
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function SuccessDialog({ title, description, open, onOpenChange }: SuccessDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <form>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>
                            {description}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Close</Button>} />
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
