"use client"

import * as React from "react"
import { Send, Paperclip, Smile, Image as ImageIcon, FileText, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export interface MessageInputProps {
  /** 发送消息（可同步/异步） */
  onSendMessage: (content: string) => void | Promise<void>

  disabled?: boolean
  placeholder?: string

  /** 受控模式：传 value + onValueChange */
  value?: string
  onValueChange?: (value: string) => void

  /** 是否显示附件/表情/更多 */
  showExtras?: boolean

  className?: string
}

export function MessageInput({
  onSendMessage,
  disabled = false,
  placeholder = "Type a message...",
  value,
  onValueChange,
  showExtras = true,
  className,
}: MessageInputProps) {
  const isControlled = value !== undefined
  const [inner, setInner] = React.useState("")
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [sending, setSending] = React.useState(false)

  const message = isControlled ? value : inner

  const setMessage = React.useCallback(
    (v: string) => {
      if (disabled) return
      if (isControlled) onValueChange?.(v)
      else setInner(v)
    },
    [disabled, isControlled, onValueChange]
  )

  const autoResize = React.useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [])

  React.useEffect(() => {
    autoResize()
  }, [message, autoResize])

  const clear = React.useCallback(() => {
    setMessage("")
    const el = textareaRef.current
    if (el) el.style.height = "auto"
  }, [setMessage])

  const handleSend = React.useCallback(async () => {
    const trimmed = (message ?? "").trim()
    if (!trimmed) return
    if (disabled || sending) return

    try {
      setSending(true)
      await onSendMessage(trimmed)
      clear()
    } finally {
      setSending(false)
    }
  }, [message, disabled, sending, onSendMessage, clear])

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSend()
      }
    },
    [handleSend]
  )

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setMessage(e.target.value)
      autoResize()
    },
    [setMessage, autoResize]
  )

  const handleFileUpload = (type: "image" | "file") => {
    // 占位：目前不做上传
    console.log(`Upload ${type}`)
  }

  const canSend = !!message?.trim() && !disabled && !sending

  return (
    <div className={cn("border-t p-4", className)}>
      <div className="flex items-end gap-5">
        {/* Extras */}
        {showExtras ? (
          <TooltipProvider>
            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={disabled || sending}
                      className="cursor-pointer disabled:cursor-not-allowed"
                      title="附件"
                    >
                      <Paperclip className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent>Attach file</TooltipContent>
              </Tooltip>

              <DropdownMenuContent side="top" align="start">
                <DropdownMenuItem onClick={() => handleFileUpload("image")} className="cursor-pointer">
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Photo or video
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleFileUpload("file")} className="cursor-pointer">
                  <FileText className="h-4 w-4 mr-2" />
                  Document
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TooltipProvider>
        ) : null}

        {/* Input */}
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            placeholder={placeholder}
            value={message ?? ""}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled || sending}
            className={cn(
              "min-h-[40px] max-h-[120px] resize-none cursor-text disabled:cursor-not-allowed",
              showExtras ? "pr-20" : "pr-3"
            )}
            rows={1}
          />

          {showExtras ? (
            <div className="absolute right-2 bottom-2 flex items-center gap-1">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={disabled || sending}
                      className="h-6 w-6 p-0 cursor-pointer disabled:cursor-not-allowed"
                      title="表情"
                    >
                      <Smile className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Add emoji</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={disabled || sending}
                      className="h-6 w-6 p-0 cursor-pointer disabled:cursor-not-allowed"
                      title="更多"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>More options</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          ) : null}
        </div>

        {/* Fixed Send button */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleSend}
                disabled={!canSend}
                className="cursor-pointer disabled:cursor-not-allowed"
                title="发送"
              >
                <Send className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Send message</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  )
}
