export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          business_name: string
          phone: string | null
          logo_url: string | null
          theme_preference: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          business_name: string
          phone?: string | null
          logo_url?: string | null
          theme_preference?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          business_name?: string
          phone?: string | null
          logo_url?: string | null
          theme_preference?: string
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string
          name: string
          color: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          color?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          color?: string
          created_at?: string
        }
      }
      articles: {
        Row: {
          id: string
          user_id: string
          category_id: string | null
          name: string
          description: string
          quantity: number
          prix_achat: number
          prix_vente: number
          image_url: string | null
          barcode: string | null
          alert_threshold: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category_id?: string | null
          name: string
          description?: string
          quantity?: number
          prix_achat: number
          prix_vente: number
          image_url?: string | null
          barcode?: string | null
          alert_threshold?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          category_id?: string | null
          name?: string
          description?: string
          quantity?: number
          prix_achat?: number
          prix_vente?: number
          image_url?: string | null
          barcode?: string | null
          alert_threshold?: number
          created_at?: string
          updated_at?: string
        }
      }
      sales: {
        Row: {
          id: string
          user_id: string
          article_id: string
          quantity_sold: number
          prix_vente_unitaire: number
          prix_achat_unitaire: number
          benefice_unitaire: number
          benefice_total: number
          montant_total: number
          client_name: string
          notes: string
          sale_date: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          article_id: string
          quantity_sold: number
          prix_vente_unitaire: number
          prix_achat_unitaire: number
          benefice_unitaire: number
          benefice_total: number
          montant_total: number
          client_name?: string
          notes?: string
          sale_date?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          article_id?: string
          quantity_sold?: number
          prix_vente_unitaire?: number
          prix_achat_unitaire?: number
          benefice_unitaire?: number
          benefice_total?: number
          montant_total?: number
          client_name?: string
          notes?: string
          sale_date?: string
          created_at?: string
        }
      }
      badges: {
        Row: {
          id: string
          user_id: string
          badge_type: string
          title: string
          description: string
          icon: string
          earned_at: string
        }
        Insert: {
          id?: string
          user_id: string
          badge_type: string
          title: string
          description: string
          icon: string
          earned_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          badge_type?: string
          title?: string
          description?: string
          icon?: string
          earned_at?: string
        }
      }
    }
  }
}
