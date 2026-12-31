# YAXORA database structure (after migration 0009)

Built from the 2026-12-31 Supabase report plus 0009. `?` means nullable, `=` shows the default, **+** marks a new column or table. Keys and constraints of existing tables are in your migrations 0001-0008; the report does not list them all.

Main chain: profiles → enrollments → enrollment_projects → submissions → evaluations → requirement results / report; enrollments → payments → certificates.


## A. Authentication, Profiles, Consents & Admin RBAC

**profiles**: `id` uuid, `full_name` text, `email` text, `avatar_url` text?, `phone_number` text?, `country` text? ='India', `student_category` text?, `education_level` text?, `field_of_study` text?, `institution_name` text?, `is_under_18` bool =false, `parental_consent_confirmed` bool =false, `profile_completed` bool =false, `role` text ='student', `created_at` timestamptz =now(), `updated_at` timestamptz =now(), `certificate_name` text?, `graduation_year` text?, `github_username` text?, `account_status` text ='active', `terms_accepted_at` timestamptz?, `privacy_policy_accepted_at` timestamptz?, `marketing_opt_in` bool =false, `preferences` jsonb ='{}', `deleted_at` timestamptz?, **+** `date_of_birth` date?, **+** `student_code` text? (unique)

**student_consents**: `id` uuid =gen_random_uuid(), `user_id` uuid, `consent_type` text, `policy_version` text, `accepted` bool, `accepted_at` timestamptz =now(), `metadata` jsonb ='{}'

**admin_roles**: `id` uuid =gen_random_uuid(), `slug` text, `name` text, `description` text?, `permissions` text[] ='{}', `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**admin_role_assignments**: `id` uuid =gen_random_uuid(), `user_id` uuid, `role_id` uuid, `assigned_by` uuid?, `assigned_at` timestamptz =now()


## B. Public Internship Catalogue & CMS

**internship_domains**: `id` uuid =gen_random_uuid(), `display_number` text, `slug` text, `name` text, `category` text, `description` text, `focus_areas` text[] ='{}', `icon_key` text, `icon_src` text?, `is_active` bool =true, `sort_order` smallint =0, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**internship_tiers**: `id` uuid =gen_random_uuid(), `tier_order` smallint, `slug` text, `name` text, `description` text, `concepts_combined` text, `exact_requirements_count` smallint, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**internship_plans**: `id` uuid =gen_random_uuid(), `slug` text, `days` smallint, `tier_id` uuid, `price_inr` int, `currency` text ='INR', `project_count` smallint, `pace_days` smallint, `grace_period_days` smallint =3, `theme_sequence` text[] ='{}', `is_popular` bool =false, `is_best_value` bool =false, `is_active` bool =true, `sort_order` smallint =0, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**projects**: `id` uuid =gen_random_uuid(), `code` text, `version` smallint =1, `domain_id` uuid, `tier_id` uuid, `theme_code` text, `title` text, `overview` text, `starter_repo_url` text?, `core_stack` text[] ='{}', `alternatives` text[] ='{}', `deliverables` text[] ='{}', `evaluation_criteria` jsonb ='{}', `metadata` jsonb ='{}', `is_active` bool =true, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**project_requirements**: `id` uuid =gen_random_uuid(), `project_id` uuid, `req_code` text, `sort_order` smallint, `requirement_text` text, `evidence_hint` text, `evaluation_rule` jsonb ='{}', `is_mandatory` bool =true, `created_at` timestamptz =now()

**plan_projects**: `id` uuid =gen_random_uuid(), `domain_id` uuid, `plan_id` uuid, `project_id` uuid, `sequence_order` smallint, `is_active` bool =true, `created_at` timestamptz =now()

**referral_codes**: `id` uuid =gen_random_uuid(), `code` text, `label` text, `partner_type` text ='partner', `is_active` bool =true, `max_uses` int?, `used_count` int =0, `expires_at` timestamptz?, `metadata` jsonb ='{}', `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**site_faqs**: `id` uuid =gen_random_uuid(), `scope` text ='home', `slug` text, `question` text, `plain_answer` text, `answer_parts` jsonb ='[]', `sort_order` smallint =0, `is_published` bool =true, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**site_content_blocks**: `id` uuid =gen_random_uuid(), `page_key` text, `block_key` text, `title` text?, `content` jsonb ='{}', `sort_order` smallint =0, `is_published` bool =true, `updated_by` uuid?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()


## C. Enrollments, Submissions & Evaluations

**enrollments**: `id` uuid =gen_random_uuid(), `user_id` uuid, `domain_id` uuid, `plan_id` uuid, `referral_code_id` uuid?, `reference_code` text, `offer_letter_ref` text, `idempotency_key` text, `price_inr_snapshot` int, `duration_days_snapshot` smallint, `grace_period_days_snapshot` smallint =3, `enrolled_at` timestamptz =now(), `confirmed_at` timestamptz?, `start_date` date, `end_date` date, `final_submission_date` date, `status` text ='awaiting_confirmation', `all_projects_passed_at` timestamptz?, `completed_at` timestamptz?, `closed_at` timestamptz?, `close_reason` text?, `consent_accepted_at` timestamptz?, `metadata` jsonb ='{}', `created_at` timestamptz =now(), `updated_at` timestamptz =now(), **+** `linkedin_post_url` text?

**enrollment_projects**: `id` uuid =gen_random_uuid(), `enrollment_id` uuid, `project_id` uuid, `sequence_order` smallint, `status` text ='locked', `unlocked_at` timestamptz?, `passed_at` timestamptz?, `submission_deadline_date` date?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**submissions**: `id` uuid =gen_random_uuid(), `enrollment_project_id` uuid, `enrollment_id` uuid, `user_id` uuid, `attempt_number` int, `repo_url` text, `commit_sha` text?, `branch_name` text?, `notes` text?, `submitted_at` timestamptz =now(), `submitted_at_ist` date, `deadline_date_snapshot` date, `in_time` bool, `status` text ='pending_evaluation', `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**evaluations**: `id` uuid =gen_random_uuid(), `submission_id` uuid, `enrollment_project_id` uuid, `attempt_number` int, `engine_version` text, `evaluation_mode` text ='automated_static', `is_reevaluation` bool =false, `replaces_evaluation_id` uuid?, `reviewer_id` uuid?, `status` text ='queued', `verdict` text?, `requirements_total` smallint =0, `requirements_met` smallint =0, `started_at` timestamptz?, `evaluated_at` timestamptz?, `evaluated_at_ist` date?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**evaluation_requirement_results**: `id` uuid =gen_random_uuid(), `evaluation_id` uuid, `project_requirement_id` uuid, `req_code` text, `feedback` text, `evidence_refs` jsonb ='[]', `created_at` timestamptz =now(), **+** `verdict` text (MET, NOT_MET, UNVERIFIED)


## D. Payments, Webhooks, Refunds, Invoices & Certificates

**payments**: `id` uuid =gen_random_uuid(), `enrollment_id` uuid, `user_id` uuid, `gateway` text ='cashfree', `gateway_order_id` text?, `gateway_payment_id` text?, `gateway_signature_verified` bool =false, `settlement_reference` text?, `idempotency_key` text, `amount_inr` int, `currency` text ='INR', `status` text ='created', `failure_reason` text?, `receipt_number` text?, `metadata` jsonb ='{}', `initiated_at` timestamptz =now(), `paid_at` timestamptz?, `failed_at` timestamptz?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**payment_webhook_events**: `id` uuid =gen_random_uuid(), `gateway` text, `event_id` text, `event_type` text, `payment_id` uuid?, `signature_valid` bool, `payload` jsonb ='{}', `processed_at` timestamptz?, `processing_error` text?, `received_at` timestamptz =now()

**payment_refunds**: `id` uuid =gen_random_uuid(), `payment_id` uuid, `requested_by` uuid?, `processed_by` uuid?, `gateway` text, `gateway_refund_id` text?, `amount_inr` int, `currency` text ='INR', `reason` text, `status` text ='requested', `admin_notes` text?, `requested_at` timestamptz =now(), `processed_at` timestamptz?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**payment_invoices**: `id` uuid =gen_random_uuid(), `payment_id` uuid, `enrollment_id` uuid, `user_id` uuid, `invoice_number` text, `billed_name` text, `billed_email` text, `subtotal_inr` int, `tax_inr` int =0, `total_inr` int, `currency` text ='INR', `pdf_storage_path` text?, `issued_at` timestamptz =now(), `created_at` timestamptz =now()

**certificates**: `id` uuid =gen_random_uuid(), `certificate_id` text, `enrollment_id` uuid, `user_id` uuid, `payment_id` uuid, `recipient_name` text, `domain_slug` text, `domain_name` text, `duration_days` smallint, `tier_name` text, `start_date` date, `end_date` date, `issue_date` date, `status` text ='issued', `revoked_at` timestamptz?, `revoked_date` date?, `revoked_reason` text?, `revoked_by` uuid?, `pdf_storage_path` text?, `issued_by` uuid?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**certificate_verifications**: `id` uuid =gen_random_uuid(), `certificate_id` text, `certificate_record_id` uuid?, `result_status` text, `verified_at` timestamptz =now(), `metadata` jsonb ='{}'


## E. YAXORA Academy (LMS + Waitlist)

**academy_waitlist**: `id` uuid =gen_random_uuid(), `name` text, `email` text, `student_category` text, `courses` text[], `other_course` text?, `price_opinion` text?, `preferred_time` text?, `goal` text?, `created_at` timestamptz =now()

**academy_course_categories**: `id` uuid =gen_random_uuid(), `slug` text, `name` text, `description` text?, `sort_order` smallint =0, `is_active` bool =true, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**academy_courses**: `id` uuid =gen_random_uuid(), `category_id` uuid?, `slug` text, `title` text, `subtitle` text?, `description` text, `duration_days` smallint =45, `price_inr` int =4999, `currency` text ='INR', `delivery_mode` text ='live_batch', `status` text ='coming_soon', `metadata` jsonb ='{}', `sort_order` smallint =0, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**academy_modules**: `id` uuid =gen_random_uuid(), `course_id` uuid, `title` text, `description` text?, `sort_order` smallint =1, `is_published` bool =false, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**academy_lessons**: `id` uuid =gen_random_uuid(), `module_id` uuid, `title` text, `summary` text?, `lesson_type` text ='live_session', `duration_minutes` smallint?, `scheduled_at` timestamptz?, `sort_order` smallint =1, `is_published` bool =false, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**academy_resources**: `id` uuid =gen_random_uuid(), `lesson_id` uuid, `title` text, `resource_type` text ='link', `url` text, `sort_order` smallint =1, `created_at` timestamptz =now()

**academy_enrollments**: `id` uuid =gen_random_uuid(), `user_id` uuid, `course_id` uuid, `batch_code` text?, `status` text ='enrolled', `enrolled_at` timestamptz =now(), `completed_at` timestamptz?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**academy_lesson_progress**: `id` uuid =gen_random_uuid(), `academy_enrollment_id` uuid, `lesson_id` uuid, `status` text ='not_started', `completed_at` timestamptz?, `updated_at` timestamptz =now()


## F. Support, Contact, Notifications & Audit Logs

**support_tickets**: `id` uuid =gen_random_uuid(), `ticket_number` text, `user_id` uuid, `enrollment_id` uuid?, `category` text ='general', `subject` text, `status` text ='open', `priority` text ='normal', `assigned_to` uuid?, `resolved_at` timestamptz?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**support_ticket_messages**: `id` uuid =gen_random_uuid(), `ticket_id` uuid, `sender_id` uuid, `sender_role` text ='student', `body` text, `is_internal_note` bool =false, `created_at` timestamptz =now()

**contact_messages**: `id` uuid =gen_random_uuid(), `name` text, `email` text, `subject` text, `message` text, `status` text ='new', `handled_by` uuid?, `created_at` timestamptz =now(), `updated_at` timestamptz =now()

**notifications**: `id` uuid =gen_random_uuid(), `user_id` uuid, `type` text, `title` text, `body` text, `action_url` text?, `read_at` timestamptz?, `created_at` timestamptz =now()

**email_logs**: `id` uuid =gen_random_uuid(), `user_id` uuid?, `recipient_email` text, `template_key` text, `provider` text?, `provider_message_id` text?, `status` text ='queued', `error_message` text?, `metadata` jsonb ='{}', `sent_at` timestamptz?, `created_at` timestamptz =now()

**student_activity_logs**: `id` uuid =gen_random_uuid(), `user_id` uuid, `enrollment_id` uuid?, `event_type` text, `summary` text, `metadata` jsonb ='{}', `created_at` timestamptz =now()

**admin_audit_logs**: `id` uuid =gen_random_uuid(), `actor_id` uuid?, `action` text, `entity_type` text, `entity_id` text?, `before_state` jsonb?, `after_state` jsonb?, `metadata` jsonb ='{}', `created_at` timestamptz =now()


## G. New tables (0009)

**+ parental_consents**: `id` uuid PK, `user_id` FK profiles, `parent_name`, `parent_email`, `method`, `verification_ref?`, `token_hash?`, `policy_version`, `status` (pending, verified, rejected, withdrawn), `requested_at`, `expires_at?`, `verified_at?`, `withdrawn_at?`

**+ evaluation_reports** (readable only after payment): `evaluation_id` PK/FK, `enrollment_id` FK, `summary?`, `report_json` jsonb, `quality_scores` jsonb, `created_at`

**+ submission_file_hashes** (server only): `submission_id` FK, `path`, `sha256`; PK (submission_id, path)
