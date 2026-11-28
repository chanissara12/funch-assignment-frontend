"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"

interface ConfirmBookingDialogProps {
  title: string
  description?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  onSubClick: () => void
  actionLabel: string
  subActionLabel: string
}

export default function ConfirmDialog({
  title,
  description,
  open,
  onOpenChange,
  onConfirm,
  onSubClick,
  actionLabel,
  subActionLabel
}: ConfirmBookingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onSubClick}>
            {subActionLabel}
          </Button>
          <Button onClick={onConfirm}>
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}