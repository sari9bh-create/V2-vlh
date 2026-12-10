-- جدول حفظ إعدادات النظام والأقسام والقنوات والرسائل وقرعة قلب التحالف
create table if not exists public.app_config (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- جدول اختياري لتسجيل عمليات السحب والإرسال
create table if not exists public.system_logs (
  id bigserial primary key,
  event_type text not null,
  details jsonb,
  created_at timestamptz not null default now()
);

-- تفعيل Row Level Security (يمكن ضبط السياسات حسب مفتاح الخدمة Server Key)
alter table public.app_config enable row level security;
alter table public.system_logs enable row level security;
