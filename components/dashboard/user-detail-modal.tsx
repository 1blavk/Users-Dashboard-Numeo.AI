"use client"

import React, { useState, useCallback } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2, ChevronDown, Mail, Calendar } from "lucide-react"
import { toast } from "sonner"
import type { User, UserStatus, UserRole } from "@/lib/types"

interface UserDetailModalProps {
  user: User | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (user: User) => Promise<boolean>
}

/**
 * Collapsible section used on mobile for grouping edit fields.
 * Defaults open so all content is immediately accessible.
 * On desktop (sm+), sections are always expanded.
 */
function CollapsibleSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="rounded-lg border border-border sm:border-0">
      {/* Collapsible header -- only interactive on mobile */}
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-foreground sm:cursor-default sm:px-0 sm:py-0 sm:pb-2"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform duration-200 sm:hidden ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Content -- always visible on sm+, toggle on mobile */}
      <div
        className={`overflow-hidden transition-all duration-200 ease-in-out sm:max-h-none sm:opacity-100 ${
          isOpen
            ? "max-h-[600px] opacity-100"
            : "max-h-0 opacity-0 sm:max-h-none sm:opacity-100"
        }`}
      >
        <div className="flex flex-col gap-3 px-3 pb-3 sm:px-0 sm:pb-0">
          {children}
        </div>
      </div>
    </div>
  )
}

export function UserDetailModal({ user, open, onOpenChange, onSave }: UserDetailModalProps) {
  const [editedUser, setEditedUser] = useState<User | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // Sync edited state when user changes
  React.useEffect(() => {
    if (user) {
      setEditedUser({ ...user })
    }
  }, [user])

  const handleSave = useCallback(async () => {
    if (!editedUser) return
    setIsSaving(true)

    const success = await onSave(editedUser)

    setIsSaving(false)

    if (success) {
      toast.success("User updated successfully", {
        description: `${editedUser.name}'s profile has been saved.`,
      })
      onOpenChange(false)
    } else {
      toast.error("Failed to update user", {
        description: "The server returned an error. Your changes have been reverted.",
      })
    }
  }, [editedUser, onSave, onOpenChange])

  if (!editedUser) return null

  const createdDate = new Date(editedUser.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary sm:h-11 sm:w-11">
              {editedUser.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="min-w-0">
              <DialogTitle className="truncate">{editedUser.name}</DialogTitle>
              <DialogDescription className="truncate font-mono text-xs">
                {editedUser.id}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Read-only info summary */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 rounded-md bg-muted/50 px-3 py-2 text-sm">
            <Mail className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate font-mono text-xs text-foreground sm:text-sm">
              {editedUser.email}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-muted/50 px-3 py-2 text-sm">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="text-xs text-muted-foreground sm:text-sm">Member since</span>
            <span className="ml-auto text-xs text-foreground sm:text-sm">{createdDate}</span>
          </div>
        </div>

        {/* Editable sections -- collapsible on mobile */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <CollapsibleSection title="Profile" defaultOpen={true}>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-name" className="text-xs text-muted-foreground">
                Name
              </Label>
              <Input
                id="edit-name"
                value={editedUser.name}
                onChange={(e) =>
                  setEditedUser((prev) => (prev ? { ...prev, name: e.target.value } : null))
                }
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-age" className="text-xs text-muted-foreground">
                Age
              </Label>
              <Input
                id="edit-age"
                type="number"
                min={18}
                max={99}
                value={editedUser.age}
                onChange={(e) =>
                  setEditedUser((prev) =>
                    prev ? { ...prev, age: parseInt(e.target.value) || prev.age } : null
                  )
                }
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Role & Status">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">Role</Label>
              <Select
                value={editedUser.role}
                onValueChange={(v) =>
                  setEditedUser((prev) => (prev ? { ...prev, role: v as UserRole } : null))
                }
              >
                <SelectTrigger aria-label="Edit role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">Status</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={editedUser.status === "active" ? "default" : "outline"}
                  size="sm"
                  className={`flex-1 sm:flex-none ${
                    editedUser.status === "active"
                      ? "bg-success text-success-foreground hover:bg-success/90"
                      : ""
                  }`}
                  onClick={() =>
                    setEditedUser((prev) =>
                      prev ? { ...prev, status: "active" as UserStatus } : null
                    )
                  }
                >
                  Active
                </Button>
                <Button
                  type="button"
                  variant={editedUser.status === "inactive" ? "default" : "outline"}
                  size="sm"
                  className={`flex-1 sm:flex-none ${
                    editedUser.status === "inactive"
                      ? "bg-muted-foreground text-background hover:bg-muted-foreground/90"
                      : ""
                  }`}
                  onClick={() =>
                    setEditedUser((prev) =>
                      prev ? { ...prev, status: "inactive" as UserStatus } : null
                    )
                  }
                >
                  Inactive
                </Button>
              </div>
            </div>
          </CollapsibleSection>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:gap-0">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="w-full sm:w-auto">
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
