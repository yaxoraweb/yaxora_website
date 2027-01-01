export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      academy_course_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      academy_courses: {
        Row: {
          category_id: string | null
          created_at: string
          currency: string
          delivery_mode: string
          description: string
          duration_days: number
          id: string
          metadata: NonNullable<Json>
          price_inr: number
          slug: string
          sort_order: number
          status: string
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          currency?: string
          delivery_mode?: string
          description: string
          duration_days?: number
          id?: string
          metadata?: NonNullable<Json>
          price_inr?: number
          slug: string
          sort_order?: number
          status?: string
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          currency?: string
          delivery_mode?: string
          description?: string
          duration_days?: number
          id?: string
          metadata?: NonNullable<Json>
          price_inr?: number
          slug?: string
          sort_order?: number
          status?: string
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_courses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "academy_course_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_enrollments: {
        Row: {
          batch_code: string | null
          completed_at: string | null
          course_id: string
          created_at: string
          enrolled_at: string
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          batch_code?: string | null
          completed_at?: string | null
          course_id: string
          created_at?: string
          enrolled_at?: string
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          batch_code?: string | null
          completed_at?: string | null
          course_id?: string
          created_at?: string
          enrolled_at?: string
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_enrollments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_lesson_progress: {
        Row: {
          academy_enrollment_id: string
          completed_at: string | null
          id: string
          lesson_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_enrollment_id: string
          completed_at?: string | null
          id?: string
          lesson_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          academy_enrollment_id?: string
          completed_at?: string | null
          id?: string
          lesson_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_lesson_progress_academy_enrollment_id_fkey"
            columns: ["academy_enrollment_id"]
            isOneToOne: false
            referencedRelation: "academy_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "academy_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_lessons: {
        Row: {
          created_at: string
          duration_minutes: number | null
          id: string
          is_published: boolean
          lesson_type: string
          module_id: string
          scheduled_at: string | null
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          lesson_type?: string
          module_id: string
          scheduled_at?: string | null
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          lesson_type?: string
          module_id?: string
          scheduled_at?: string | null
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_resources: {
        Row: {
          created_at: string
          id: string
          lesson_id: string
          resource_type: string
          sort_order: number
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lesson_id: string
          resource_type?: string
          sort_order?: number
          title: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          lesson_id?: string
          resource_type?: string
          sort_order?: number
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_resources_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "academy_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_waitlist: {
        Row: {
          courses: string[]
          created_at: string
          email: string
          goal: string | null
          id: string
          name: string
          other_course: string | null
          preferred_time: string | null
          price_opinion: string | null
          student_category: string
        }
        ComputedFields: never
        Insert: {
          courses: string[]
          created_at?: string
          email: string
          goal?: string | null
          id?: string
          name: string
          other_course?: string | null
          preferred_time?: string | null
          price_opinion?: string | null
          student_category: string
        }
        Update: {
          courses?: string[]
          created_at?: string
          email?: string
          goal?: string | null
          id?: string
          name?: string
          other_course?: string | null
          preferred_time?: string | null
          price_opinion?: string | null
          student_category?: string
        }
        Relationships: []
      }
      admin_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          after_state: Json | null
          before_state: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "admin_audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_role_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_role_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_assignments_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "admin_roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          permissions: string[]
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          permissions?: string[]
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          permissions?: string[]
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      certificate_verifications: {
        Row: {
          certificate_id: string
          certificate_record_id: string | null
          id: string
          metadata: NonNullable<Json>
          result_status: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          certificate_id: string
          certificate_record_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          result_status: string
          verified_at?: string
        }
        Update: {
          certificate_id?: string
          certificate_record_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          result_status?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificate_verifications_certificate_record_id_fkey"
            columns: ["certificate_record_id"]
            isOneToOne: false
            referencedRelation: "certificates"
            referencedColumns: ["id"]
          },
        ]
      }
      certificates: {
        Row: {
          certificate_id: string
          created_at: string
          domain_name: string
          domain_slug: string
          duration_days: number
          end_date: string
          enrollment_id: string
          id: string
          issue_date: string
          issued_by: string | null
          payment_id: string
          pdf_storage_path: string | null
          recipient_name: string
          revoked_at: string | null
          revoked_by: string | null
          revoked_date: string | null
          revoked_reason: string | null
          start_date: string
          status: string
          tier_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_id: string
          created_at?: string
          domain_name: string
          domain_slug: string
          duration_days: number
          end_date: string
          enrollment_id: string
          id?: string
          issue_date: string
          issued_by?: string | null
          payment_id: string
          pdf_storage_path?: string | null
          recipient_name: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_date?: string | null
          revoked_reason?: string | null
          start_date: string
          status?: string
          tier_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          certificate_id?: string
          created_at?: string
          domain_name?: string
          domain_slug?: string
          duration_days?: number
          end_date?: string
          enrollment_id?: string
          id?: string
          issue_date?: string
          issued_by?: string | null
          payment_id?: string
          pdf_storage_path?: string | null
          recipient_name?: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_date?: string | null
          revoked_reason?: string | null
          start_date?: string
          status?: string
          tier_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: true
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_issued_by_fkey"
            columns: ["issued_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          handled_by: string | null
          id: string
          message: string
          name: string
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          handled_by?: string | null
          id?: string
          message: string
          name: string
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          handled_by?: string | null
          id?: string
          message?: string
          name?: string
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_messages_handled_by_fkey"
            columns: ["handled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          metadata: NonNullable<Json>
          provider: string | null
          provider_message_id: string | null
          recipient_email: string
          sent_at: string | null
          status: string
          template_key: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_message_id?: string | null
          recipient_email: string
          sent_at?: string | null
          status?: string
          template_key: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_message_id?: string | null
          recipient_email?: string
          sent_at?: string | null
          status?: string
          template_key?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollment_projects: {
        Row: {
          created_at: string
          enrollment_id: string
          id: string
          passed_at: string | null
          project_id: string
          sequence_order: number
          status: string
          submission_deadline_date: string | null
          unlocked_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enrollment_id: string
          id?: string
          passed_at?: string | null
          project_id: string
          sequence_order: number
          status?: string
          submission_deadline_date?: string | null
          unlocked_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          enrollment_id?: string
          id?: string
          passed_at?: string | null
          project_id?: string
          sequence_order?: number
          status?: string
          submission_deadline_date?: string | null
          unlocked_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_projects_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_projects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          all_projects_passed_at: string | null
          close_reason: string | null
          closed_at: string | null
          completed_at: string | null
          confirmed_at: string | null
          consent_accepted_at: string | null
          created_at: string
          domain_id: string
          duration_days_snapshot: number
          end_date: string
          enrolled_at: string
          final_submission_date: string
          grace_period_days_snapshot: number
          id: string
          idempotency_key: string
          linkedin_post_url: string | null
          metadata: NonNullable<Json>
          offer_letter_ref: string
          plan_id: string
          price_inr_snapshot: number
          reference_code: string
          referral_code_id: string | null
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          all_projects_passed_at?: string | null
          close_reason?: string | null
          closed_at?: string | null
          completed_at?: string | null
          confirmed_at?: string | null
          consent_accepted_at?: string | null
          created_at?: string
          domain_id: string
          duration_days_snapshot: number
          end_date: string
          enrolled_at?: string
          final_submission_date: string
          grace_period_days_snapshot?: number
          id?: string
          idempotency_key: string
          linkedin_post_url?: string | null
          metadata?: NonNullable<Json>
          offer_letter_ref: string
          plan_id: string
          price_inr_snapshot: number
          reference_code: string
          referral_code_id?: string | null
          start_date: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          all_projects_passed_at?: string | null
          close_reason?: string | null
          closed_at?: string | null
          completed_at?: string | null
          confirmed_at?: string | null
          consent_accepted_at?: string | null
          created_at?: string
          domain_id?: string
          duration_days_snapshot?: number
          end_date?: string
          enrolled_at?: string
          final_submission_date?: string
          grace_period_days_snapshot?: number
          id?: string
          idempotency_key?: string
          linkedin_post_url?: string | null
          metadata?: NonNullable<Json>
          offer_letter_ref?: string
          plan_id?: string
          price_inr_snapshot?: number
          reference_code?: string
          referral_code_id?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "internship_domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "internship_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_referral_code_id_fkey"
            columns: ["referral_code_id"]
            isOneToOne: false
            referencedRelation: "referral_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_reports: {
        Row: {
          created_at: string
          enrollment_id: string
          evaluation_id: string
          quality_scores: NonNullable<Json>
          report_json: NonNullable<Json>
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enrollment_id: string
          evaluation_id: string
          quality_scores?: NonNullable<Json>
          report_json?: NonNullable<Json>
          summary?: string | null
        }
        Update: {
          created_at?: string
          enrollment_id?: string
          evaluation_id?: string
          quality_scores?: NonNullable<Json>
          report_json?: NonNullable<Json>
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_reports_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_reports_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: true
            referencedRelation: "evaluations"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_requirement_results: {
        Row: {
          created_at: string
          evaluation_id: string
          evidence_refs: NonNullable<Json>
          feedback: string
          id: string
          project_requirement_id: string
          req_code: string
          verdict: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evaluation_id: string
          evidence_refs?: NonNullable<Json>
          feedback: string
          id?: string
          project_requirement_id: string
          req_code: string
          verdict: string
        }
        Update: {
          created_at?: string
          evaluation_id?: string
          evidence_refs?: NonNullable<Json>
          feedback?: string
          id?: string
          project_requirement_id?: string
          req_code?: string
          verdict?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_requirement_results_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_requirement_results_project_requirement_id_fkey"
            columns: ["project_requirement_id"]
            isOneToOne: false
            referencedRelation: "project_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluations: {
        Row: {
          attempt_number: number
          created_at: string
          engine_version: string
          enrollment_project_id: string
          evaluated_at: string | null
          evaluated_at_ist: string | null
          evaluation_mode: string
          id: string
          is_reevaluation: boolean
          replaces_evaluation_id: string | null
          requirements_met: number
          requirements_total: number
          reviewer_id: string | null
          started_at: string | null
          status: string
          submission_id: string
          updated_at: string
          verdict: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number: number
          created_at?: string
          engine_version: string
          enrollment_project_id: string
          evaluated_at?: string | null
          evaluated_at_ist?: string | null
          evaluation_mode?: string
          id?: string
          is_reevaluation?: boolean
          replaces_evaluation_id?: string | null
          requirements_met?: number
          requirements_total?: number
          reviewer_id?: string | null
          started_at?: string | null
          status?: string
          submission_id: string
          updated_at?: string
          verdict?: string | null
        }
        Update: {
          attempt_number?: number
          created_at?: string
          engine_version?: string
          enrollment_project_id?: string
          evaluated_at?: string | null
          evaluated_at_ist?: string | null
          evaluation_mode?: string
          id?: string
          is_reevaluation?: boolean
          replaces_evaluation_id?: string | null
          requirements_met?: number
          requirements_total?: number
          reviewer_id?: string | null
          started_at?: string | null
          status?: string
          submission_id?: string
          updated_at?: string
          verdict?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluations_enrollment_project_id_fkey"
            columns: ["enrollment_project_id"]
            isOneToOne: false
            referencedRelation: "enrollment_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_replaces_evaluation_id_fkey"
            columns: ["replaces_evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      internship_domains: {
        Row: {
          category: string
          created_at: string
          description: string
          display_number: string
          focus_areas: string[]
          icon_key: string
          icon_src: string | null
          id: string
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description: string
          display_number: string
          focus_areas?: string[]
          icon_key: string
          icon_src?: string | null
          id?: string
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          display_number?: string
          focus_areas?: string[]
          icon_key?: string
          icon_src?: string | null
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      internship_plans: {
        Row: {
          created_at: string
          currency: string
          days: number
          grace_period_days: number
          id: string
          is_active: boolean
          is_best_value: boolean
          is_popular: boolean
          pace_days: number
          price_inr: number
          project_count: number
          slug: string
          sort_order: number
          theme_sequence: string[]
          tier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          days: number
          grace_period_days?: number
          id?: string
          is_active?: boolean
          is_best_value?: boolean
          is_popular?: boolean
          pace_days: number
          price_inr: number
          project_count: number
          slug: string
          sort_order?: number
          theme_sequence?: string[]
          tier_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          days?: number
          grace_period_days?: number
          id?: string
          is_active?: boolean
          is_best_value?: boolean
          is_popular?: boolean
          pace_days?: number
          price_inr?: number
          project_count?: number
          slug?: string
          sort_order?: number
          theme_sequence?: string[]
          tier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "internship_plans_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "internship_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      internship_tiers: {
        Row: {
          concepts_combined: string
          created_at: string
          description: string
          exact_requirements_count: number
          id: string
          name: string
          slug: string
          tier_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          concepts_combined: string
          created_at?: string
          description: string
          exact_requirements_count: number
          id?: string
          name: string
          slug: string
          tier_order: number
          updated_at?: string
        }
        Update: {
          concepts_combined?: string
          created_at?: string
          description?: string
          exact_requirements_count?: number
          id?: string
          name?: string
          slug?: string
          tier_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          body: string
          created_at: string
          id: string
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          body: string
          created_at?: string
          id?: string
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          action_url?: string | null
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parental_consents: {
        Row: {
          expires_at: string | null
          id: string
          method: string
          parent_email: string
          parent_name: string
          policy_version: string
          requested_at: string
          status: string
          token_hash: string | null
          user_id: string
          verification_ref: string | null
          verified_at: string | null
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          expires_at?: string | null
          id?: string
          method: string
          parent_email: string
          parent_name: string
          policy_version: string
          requested_at?: string
          status?: string
          token_hash?: string | null
          user_id: string
          verification_ref?: string | null
          verified_at?: string | null
          withdrawn_at?: string | null
        }
        Update: {
          expires_at?: string | null
          id?: string
          method?: string
          parent_email?: string
          parent_name?: string
          policy_version?: string
          requested_at?: string
          status?: string
          token_hash?: string | null
          user_id?: string
          verification_ref?: string | null
          verified_at?: string | null
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parental_consents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_invoices: {
        Row: {
          billed_email: string
          billed_name: string
          created_at: string
          currency: string
          enrollment_id: string
          id: string
          invoice_number: string
          issued_at: string
          payment_id: string
          pdf_storage_path: string | null
          subtotal_inr: number
          tax_inr: number
          total_inr: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billed_email: string
          billed_name: string
          created_at?: string
          currency?: string
          enrollment_id: string
          id?: string
          invoice_number: string
          issued_at?: string
          payment_id: string
          pdf_storage_path?: string | null
          subtotal_inr: number
          tax_inr?: number
          total_inr: number
          user_id: string
        }
        Update: {
          billed_email?: string
          billed_name?: string
          created_at?: string
          currency?: string
          enrollment_id?: string
          id?: string
          invoice_number?: string
          issued_at?: string
          payment_id?: string
          pdf_storage_path?: string | null
          subtotal_inr?: number
          tax_inr?: number
          total_inr?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_invoices_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_invoices_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_invoices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_refunds: {
        Row: {
          admin_notes: string | null
          amount_inr: number
          created_at: string
          currency: string
          gateway: string
          gateway_refund_id: string | null
          id: string
          payment_id: string
          processed_at: string | null
          processed_by: string | null
          reason: string
          requested_at: string
          requested_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount_inr: number
          created_at?: string
          currency?: string
          gateway: string
          gateway_refund_id?: string | null
          id?: string
          payment_id: string
          processed_at?: string | null
          processed_by?: string | null
          reason: string
          requested_at?: string
          requested_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          amount_inr?: number
          created_at?: string
          currency?: string
          gateway?: string
          gateway_refund_id?: string | null
          id?: string
          payment_id?: string
          processed_at?: string | null
          processed_by?: string | null
          reason?: string
          requested_at?: string
          requested_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_refunds_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_refunds_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_webhook_events: {
        Row: {
          event_id: string
          event_type: string
          gateway: string
          id: string
          payload: NonNullable<Json>
          payment_id: string | null
          processed_at: string | null
          processing_error: string | null
          received_at: string
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type: string
          gateway: string
          id?: string
          payload?: NonNullable<Json>
          payment_id?: string | null
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
          signature_valid: boolean
        }
        Update: {
          event_id?: string
          event_type?: string
          gateway?: string
          id?: string
          payload?: NonNullable<Json>
          payment_id?: string | null
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
          signature_valid?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "payment_webhook_events_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_inr: number
          created_at: string
          currency: string
          enrollment_id: string
          failed_at: string | null
          failure_reason: string | null
          gateway: string
          gateway_order_id: string | null
          gateway_payment_id: string | null
          gateway_signature_verified: boolean
          id: string
          idempotency_key: string
          initiated_at: string
          metadata: NonNullable<Json>
          paid_at: string | null
          receipt_number: string | null
          settlement_reference: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_inr: number
          created_at?: string
          currency?: string
          enrollment_id: string
          failed_at?: string | null
          failure_reason?: string | null
          gateway?: string
          gateway_order_id?: string | null
          gateway_payment_id?: string | null
          gateway_signature_verified?: boolean
          id?: string
          idempotency_key: string
          initiated_at?: string
          metadata?: NonNullable<Json>
          paid_at?: string | null
          receipt_number?: string | null
          settlement_reference?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_inr?: number
          created_at?: string
          currency?: string
          enrollment_id?: string
          failed_at?: string | null
          failure_reason?: string | null
          gateway?: string
          gateway_order_id?: string | null
          gateway_payment_id?: string | null
          gateway_signature_verified?: boolean
          id?: string
          idempotency_key?: string
          initiated_at?: string
          metadata?: NonNullable<Json>
          paid_at?: string | null
          receipt_number?: string | null
          settlement_reference?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_projects: {
        Row: {
          created_at: string
          domain_id: string
          id: string
          is_active: boolean
          plan_id: string
          project_id: string
          sequence_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          id?: string
          is_active?: boolean
          plan_id: string
          project_id: string
          sequence_order: number
        }
        Update: {
          created_at?: string
          domain_id?: string
          id?: string
          is_active?: boolean
          plan_id?: string
          project_id?: string
          sequence_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "plan_projects_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "internship_domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_projects_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "internship_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_projects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_status: string
          avatar_url: string | null
          certificate_name: string | null
          country: string | null
          created_at: string
          date_of_birth: string | null
          deleted_at: string | null
          education_level: string | null
          email: string
          field_of_study: string | null
          full_name: string
          gender: string | null
          github_profile_url: string | null
          github_username: string | null
          graduation_year: string | null
          id: string
          institution_name: string | null
          is_under_18: boolean
          linkedin_url: string | null
          marketing_opt_in: boolean
          parental_consent_confirmed: boolean
          phone_number: string | null
          preferences: NonNullable<Json>
          privacy_policy_accepted_at: string | null
          profile_completed: boolean
          role: string
          state: string | null
          student_category: string | null
          student_code: string | null
          terms_accepted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_status?: string
          avatar_url?: string | null
          certificate_name?: string | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          deleted_at?: string | null
          education_level?: string | null
          email: string
          field_of_study?: string | null
          full_name: string
          gender?: string | null
          github_profile_url?: string | null
          github_username?: string | null
          graduation_year?: string | null
          id: string
          institution_name?: string | null
          is_under_18?: boolean
          linkedin_url?: string | null
          marketing_opt_in?: boolean
          parental_consent_confirmed?: boolean
          phone_number?: string | null
          preferences?: NonNullable<Json>
          privacy_policy_accepted_at?: string | null
          profile_completed?: boolean
          role?: string
          state?: string | null
          student_category?: string | null
          student_code?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
        }
        Update: {
          account_status?: string
          avatar_url?: string | null
          certificate_name?: string | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          deleted_at?: string | null
          education_level?: string | null
          email?: string
          field_of_study?: string | null
          full_name?: string
          gender?: string | null
          github_profile_url?: string | null
          github_username?: string | null
          graduation_year?: string | null
          id?: string
          institution_name?: string | null
          is_under_18?: boolean
          linkedin_url?: string | null
          marketing_opt_in?: boolean
          parental_consent_confirmed?: boolean
          phone_number?: string | null
          preferences?: NonNullable<Json>
          privacy_policy_accepted_at?: string | null
          profile_completed?: boolean
          role?: string
          state?: string | null
          student_category?: string | null
          student_code?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_requirements: {
        Row: {
          created_at: string
          evaluation_rule: NonNullable<Json>
          evidence_hint: string
          id: string
          is_mandatory: boolean
          project_id: string
          req_code: string
          requirement_text: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evaluation_rule?: NonNullable<Json>
          evidence_hint: string
          id?: string
          is_mandatory?: boolean
          project_id: string
          req_code: string
          requirement_text: string
          sort_order: number
        }
        Update: {
          created_at?: string
          evaluation_rule?: NonNullable<Json>
          evidence_hint?: string
          id?: string
          is_mandatory?: boolean
          project_id?: string
          req_code?: string
          requirement_text?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_requirements_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          alternatives: string[]
          code: string
          core_stack: string[]
          created_at: string
          deliverables: string[]
          domain_id: string
          evaluation_criteria: NonNullable<Json>
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          overview: string
          starter_repo_url: string | null
          theme_code: string
          tier_id: string
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          alternatives?: string[]
          code: string
          core_stack?: string[]
          created_at?: string
          deliverables?: string[]
          domain_id: string
          evaluation_criteria?: NonNullable<Json>
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          overview: string
          starter_repo_url?: string | null
          theme_code: string
          tier_id: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          alternatives?: string[]
          code?: string
          core_stack?: string[]
          created_at?: string
          deliverables?: string[]
          domain_id?: string
          evaluation_criteria?: NonNullable<Json>
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          overview?: string
          starter_repo_url?: string | null
          theme_code?: string
          tier_id?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "projects_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "internship_domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "internship_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          label: string
          max_uses: number | null
          metadata: NonNullable<Json>
          partner_type: string
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          label: string
          max_uses?: number | null
          metadata?: NonNullable<Json>
          partner_type?: string
          updated_at?: string
          used_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          label?: string
          max_uses?: number | null
          metadata?: NonNullable<Json>
          partner_type?: string
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      site_content_blocks: {
        Row: {
          block_key: string
          content: NonNullable<Json>
          created_at: string
          id: string
          is_published: boolean
          page_key: string
          sort_order: number
          title: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          block_key: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_published?: boolean
          page_key: string
          sort_order?: number
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          block_key?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_published?: boolean
          page_key?: string
          sort_order?: number
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "site_content_blocks_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_faqs: {
        Row: {
          answer_parts: NonNullable<Json>
          created_at: string
          id: string
          is_published: boolean
          plain_answer: string
          question: string
          scope: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_parts?: NonNullable<Json>
          created_at?: string
          id?: string
          is_published?: boolean
          plain_answer: string
          question: string
          scope?: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer_parts?: NonNullable<Json>
          created_at?: string
          id?: string
          is_published?: boolean
          plain_answer?: string
          question?: string
          scope?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      student_activity_logs: {
        Row: {
          created_at: string
          enrollment_id: string | null
          event_type: string
          id: string
          metadata: NonNullable<Json>
          summary: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enrollment_id?: string | null
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          summary: string
          user_id: string
        }
        Update: {
          created_at?: string
          enrollment_id?: string | null
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          summary?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_activity_logs_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_consents: {
        Row: {
          accepted: boolean
          accepted_at: string
          consent_type: string
          id: string
          metadata: NonNullable<Json>
          policy_version: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted: boolean
          accepted_at?: string
          consent_type: string
          id?: string
          metadata?: NonNullable<Json>
          policy_version: string
          user_id: string
        }
        Update: {
          accepted?: boolean
          accepted_at?: string
          consent_type?: string
          id?: string
          metadata?: NonNullable<Json>
          policy_version?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_consents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      submission_file_hashes: {
        Row: {
          path: string
          sha256: string
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          path: string
          sha256: string
          submission_id: string
        }
        Update: {
          path?: string
          sha256?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submission_file_hashes_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      submissions: {
        Row: {
          attempt_number: number
          branch_name: string | null
          commit_sha: string | null
          created_at: string
          deadline_date_snapshot: string
          enrollment_id: string
          enrollment_project_id: string
          id: string
          idempotency_key: string | null
          in_time: boolean
          notes: string | null
          repo_url: string
          status: string
          submitted_at: string
          submitted_at_ist: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_number: number
          branch_name?: string | null
          commit_sha?: string | null
          created_at?: string
          deadline_date_snapshot: string
          enrollment_id: string
          enrollment_project_id: string
          id?: string
          idempotency_key?: string | null
          in_time: boolean
          notes?: string | null
          repo_url: string
          status?: string
          submitted_at?: string
          submitted_at_ist: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempt_number?: number
          branch_name?: string | null
          commit_sha?: string | null
          created_at?: string
          deadline_date_snapshot?: string
          enrollment_id?: string
          enrollment_project_id?: string
          id?: string
          idempotency_key?: string | null
          in_time?: boolean
          notes?: string | null
          repo_url?: string
          status?: string
          submitted_at?: string
          submitted_at_ist?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_enrollment_project_id_fkey"
            columns: ["enrollment_project_id"]
            isOneToOne: false
            referencedRelation: "enrollment_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          is_internal_note: boolean
          sender_id: string
          sender_role: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_internal_note?: boolean
          sender_id: string
          sender_role?: string
          ticket_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_internal_note?: boolean
          sender_id?: string
          sender_role?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          enrollment_id: string | null
          id: string
          priority: string
          resolved_at: string | null
          status: string
          subject: string
          ticket_number: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          enrollment_id?: string | null
          id?: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject: string
          ticket_number: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          enrollment_id?: string | null
          id?: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string
          ticket_number?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_enrollment_atomic: {
        Args: {
          p_consent_accepted_at?: string
          p_field_slug: string
          p_idempotency_key?: string
          p_plan_days: number
          p_referral_code?: string
          p_start_date: string
          p_user_id: string
        }
        Returns: Json
      }
      has_admin_permission: {
        Args: { p_permission: string; p_user_id?: string }
        Returns: boolean
      }
      is_admin: { Args: { p_user_id?: string }; Returns: boolean }
      submit_project_atomic: {
        Args: {
          p_branch_name: string
          p_commit_sha: string
          p_enrollment_project_id: string
          p_idempotency_key?: string
          p_notes?: string
          p_repo_url: string
          p_user_id: string
        }
        Returns: Json
      }
      verify_certificate: { Args: { p_certificate_id: string }; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
