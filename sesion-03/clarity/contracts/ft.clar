;; This contract implements the SIP-010 fungible token standard
(impl-trait 'SP3FBR2AGK5H9QBDH3EEN6DF8EK8JY7RX8QJ5SVTE.sip-010-trait-ft-standard.sip-010-ft-trait)

;; Define the fungible token
(define-fungible-token stacks-latam)

;; Define constants
(define-constant CONTRACT_OWNER tx-sender)
(define-constant TOKEN_SUPPLY u1000)
(define-constant TOKEN_NAME "stacks-latam")
(define-constant TOKEN_SYMBOL "STX-LATAM")
(define-constant TOKEN_DECIMALS u6)

;; Error constants
(define-constant ERR_OWNER_ONLY (err u100))
(define-constant ERR_NOT_ENOUGH_BALANCE (err u101))
(define-constant ERR_MINTING_DISABLED (err u102))
(define-constant ERR_BURNING_DISABLED (err u103))

;; Data variables
(define-data-var minting-enabled bool true)
(define-data-var burning-enabled bool true)

;; SIP-010 function: Get token name
(define-read-only (get-name)
  (ok TOKEN_NAME)
)

;; SIP-010 function: Get token symbol
(define-read-only (get-symbol)
  (ok TOKEN_SYMBOL)
)

;; SIP-010 function: Get token decimals
(define-read-only (get-decimals)
  (ok TOKEN_DECIMALS)
)

;; SIP-010 function: Get token balance for a principal
(define-read-only (get-balance (who principal))
  (ok (ft-get-balance stacks-latam who))
)

;; SIP-010 function: Get total supply
(define-read-only (get-total-supply)
  (ok (ft-get-supply stacks-latam))
)

;; SIP-010 function: Get token URI (optional metadata)
(define-read-only (get-token-uri)
  (ok none)
)

;; SIP-010 function: Transfer tokens
(define-public (transfer
    (amount uint)
    (sender principal)
    (recipient principal)
    (memo (optional (buff 34)))
  )
  (begin
    ;; #[filter(sender)]
    (asserts! (is-eq tx-sender sender) ERR_NOT_ENOUGH_BALANCE)
    (ft-transfer? stacks-latam amount sender recipient memo)
  )
)

;; SIP-010 function: Mint tokens (only contract owner)
(define-public (mint
    (amount uint)
    (recipient principal)
  )
  (begin
    ;; Only contract owner can mint
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_OWNER_ONLY)
    ;; Check if minting is enabled
    (asserts! (var-get minting-enabled) ERR_MINTING_DISABLED)
    ;; Check that total supply won't exceed limit
    (asserts! (<= (+ (ft-get-supply stacks-latam) amount) TOKEN_SUPPLY) ERR_NOT_ENOUGH_BALANCE)
    ;; Mint the tokens
    (ft-mint? stacks-latam amount recipient)
  )
)

;; SIP-010 function: Burn tokens (only contract owner)
(define-public (burn
    (amount uint)
    (sender principal)
  )
  (begin
    ;; Only contract owner can burn
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_OWNER_ONLY)
    ;; Check if burning is enabled
    (asserts! (var-get burning-enabled) ERR_BURNING_DISABLED)
    ;; Check sender has enough balance
    (asserts! (>= (ft-get-balance stacks-latam sender) amount) ERR_NOT_ENOUGH_BALANCE)
    ;; Burn the tokens
    (ft-burn? stacks-latam amount sender)
  )
)

;; Admin function: Toggle minting
(define-public (set-minting-enabled (enabled bool))
  (begin
    ;; Only contract owner can toggle minting
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_OWNER_ONLY)
    ;; Update minting status
    (var-set minting-enabled enabled)
    (ok enabled)
  )
)

;; Admin function: Toggle burning
(define-public (set-burning-enabled (enabled bool))
  (begin
    ;; Only contract owner can toggle burning
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_OWNER_ONLY)
    ;; Update burning status
    (var-set burning-enabled enabled)
    (ok enabled)
  )
)

;; Initialize the contract by minting initial supply to contract owner
(define-public (initialize)
  (begin
    ;; Only contract owner can initialize
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_OWNER_ONLY)
    ;; Mint initial supply to contract owner
    (ft-mint? stacks-latam TOKEN_SUPPLY CONTRACT_OWNER)
  )
)
