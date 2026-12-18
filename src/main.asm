org 0x7C00
bits 16


%define ENDL 0x0D, 0x0A


start:
    jmp main


;
; Prints a string to the screen.
; Params:
;     ds:si points to string
;
puts:
    ; save registers we will modify
    push si
    push ax

.loop:
    lodsb               ; loads next character into al
    or al, al           ; verify if next character is null?
    jz .done

    mov ah, 0x0E
    mov bx, 0
    int 0x10            ; call BIOS interrupt
    jmp .loop

.done:
    pop ax
    pop si
    ret



main:

    ; setup data segments
    mov ax, 0           ; can't write to ds/es directly
    mov ds, ax
    mov es, ax

    ; setup stack
    mov ss, ax
    mov sp, 0x7C00      ; stack grows downwards from where we are loaded in memory

    ; print message endlessly
.print_loop:
    mov si, msg_greet
    call puts
    jmp .print_loop


msg_greet: db 'Hello, human.', ENDL, 0


times 510-($-$$) db 0
dw 0AA55h