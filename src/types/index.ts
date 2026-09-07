export interface Profile {
  id: string
  username: string
  created_at: string
}

export interface Poll {
  id: string
  title: string
  description: string
  created_by: string | null
  created_at: string
  allow_multiple: boolean
  max_choices: number | null
  is_active: boolean
  is_public: boolean
  password_hash?: string | null
  closes_at: string | null
  require_name: boolean
  names_visibility: 'public' | 'admin'
  admin_token?: string | null
  profiles?: Profile
  options?: PollOption[]
}

export interface PollOption {
  id: string
  poll_id: string
  option_text: string
  position?: number
  votes?: Vote[]
  vote_count?: number
}

export interface Vote {
  id: string
  poll_id: string
  option_id: string
  voter_id: string | null
  voter_session: string
  voter_name: string
  created_at: string
}
