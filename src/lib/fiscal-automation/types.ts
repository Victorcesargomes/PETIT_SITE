export type FiscalIntentType =
  | 'fiscal_status'
  | 'guide_recalculation'
  | 'cnd'
  | 'human_support'
  | 'unknown'

export type GuideType = 'das_mei' | 'das_simples' | 'darf' | 'other' | 'unknown'

export type AutomationStatus =
  | 'received'
  | 'awaiting_data'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'handoff_required'

export type MissingField = 'companyDocument' | 'guideType' | 'requestedPeriod' | 'paymentDueDate'

export type OutboundMessage =
  | {
      type: 'text'
      text: string
    }
  | {
      type: 'document'
      fileName: string
      mimeType: string
      caption?: string
      base64Data: string
    }

export type AutomationClassification = {
  requestType: FiscalIntentType
  guideType: GuideType
  companyDocument?: string
  requestedPeriod?: string
  paymentDueDate?: string
  confidence: number
  summary: string
}

export type ConversationContext = {
  id?: string
  status?: AutomationStatus
  requestType?: FiscalIntentType
  guideType?: GuideType
  companyDocument?: string
  requestedPeriod?: string
  paymentDueDate?: string
  missingFields?: MissingField[]
}

export type AutomationRequestInput = {
  phone: string
  message: string
  profileName?: string
  origin: 'whatsapp' | 'api' | 'dashboard'
  rawPayload?: unknown
}

export type AutomationReply = {
  requestId?: string
  status: AutomationStatus
  messages: OutboundMessage[]
  summary: string
}
