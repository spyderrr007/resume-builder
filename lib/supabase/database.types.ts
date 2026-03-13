import { ResumeData, TemplateId } from '@/types/resume';

export interface Database {
  public: {
    Tables: {
      resumes: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          template_id: TemplateId;
          data: ResumeData;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string;
          template_id?: TemplateId;
          data?: ResumeData;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          template_id?: TemplateId;
          data?: ResumeData;
          updated_at?: string;
        };
        Relationships: [];
      };
      user_template_access: {
        Row: {
          user_id: string;
          template_id: string;
          unlocked_at: string;
        };
        Insert: {
          user_id: string;
          template_id: string;
          unlocked_at?: string;
        };
        Update: {
          template_id?: string;
          unlocked_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
