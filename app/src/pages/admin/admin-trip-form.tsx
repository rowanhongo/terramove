import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, Select, Textarea } from "@/components/ui/field";
import { ALBUMS } from "@/lib/gallery";
import { TRIP_IMAGES_BUCKET, supabase } from "@/lib/supabase";
import { useTrips } from "@/lib/trips-store";
import { TRIP_TYPE_LABEL, type TripRow, type TripType } from "@/lib/trips";
import { AdminGate } from "@/pages/admin/admin-layout";

const LEVELS: TripRow["level"][] = ["Easy", "Moderate", "Challenging"];

/** Every photo already on the site, so admins can reuse one without uploading. */
const SITE_PHOTOS = ALBUMS.map((a) => ({
  album: a.title,
  photos: a.photos.map((p) => ({ src: p.src, caption: p.caption })),
}));

interface FormState {
  title: string;
  type: TripType;
  start_date: string;
  end_date: string;
  location: string;
  meeting_point: string;
  price_rwf: string;
  capacity: string;
  booked: string;
  level: TripRow["level"];
  summary: string;
  included: string;
  bring: string;
  image: string;
  published: boolean;
}

const EMPTY: FormState = {
  title: "",
  type: "hike",
  start_date: "",
  end_date: "",
  location: "",
  meeting_point: "",
  price_rwf: "",
  capacity: "",
  booked: "0",
  level: "Easy",
  summary: "",
  included: "",
  bring: "",
  image: SITE_PHOTOS[0]?.photos[0]?.src ?? "",
  published: true,
};

const fromRow = (r: TripRow): FormState => ({
  title: r.title,
  type: r.type,
  start_date: r.start_date,
  end_date: r.end_date ?? "",
  location: r.location,
  meeting_point: r.meeting_point,
  price_rwf: String(r.price_rwf),
  capacity: String(r.capacity),
  booked: String(r.booked),
  level: r.level,
  summary: r.summary,
  included: r.included.join("\n"),
  bring: r.bring.join("\n"),
  image: r.image,
  published: r.published,
});

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

/** "Lake Kivu Weekend" + "2027-01-16" -> "lake-kivu-weekend-2027-01". Used in the trip's web address. */
const makeId = (title: string, start: string) =>
  `${title}-${start.slice(0, 7)}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Shrinks a photo to at most 1600px and converts it to WebP before upload. */
async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not read that photo"))), "image/webp", 0.8)
  );
}

function TripForm() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const { reload: reloadSite } = useTrips();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew || !supabase) return;
    supabase
      .from("trips")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else if (!data) setError("That trip doesn't exist (it may have been deleted).");
        else setForm(fromRow(data as TripRow));
        setLoading(false);
      });
  }, [id, isNew]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const isSitePhoto = useMemo(
    () => SITE_PHOTOS.some((a) => a.photos.some((p) => p.src === form.image)),
    [form.image]
  );

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !supabase) return;
    setUploading(true);
    setError("");
    try {
      const blob = await shrinkImage(file);
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
      const { error } = await supabase.storage
        .from(TRIP_IMAGES_BUCKET)
        .upload(path, blob, { contentType: "image/webp" });
      if (error) throw error;
      set("image", supabase.storage.from(TRIP_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl);
    } catch (err) {
      setError(`Photo upload failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setError("");

    const price = Number(form.price_rwf);
    const capacity = Number(form.capacity);
    const booked = Number(form.booked || 0);
    if (form.end_date && form.end_date < form.start_date) {
      return setError("The end date is before the start date.");
    }
    if (booked > capacity) {
      return setError(`Booked (${booked}) is more than the number of spots (${capacity}).`);
    }

    const row: Omit<TripRow, "id"> = {
      title: form.title.trim(),
      type: form.type,
      start_date: form.start_date,
      end_date: form.end_date || null,
      location: form.location.trim(),
      meeting_point: form.meeting_point.trim(),
      price_rwf: price,
      capacity,
      booked,
      level: form.level,
      summary: form.summary.trim(),
      included: lines(form.included),
      bring: lines(form.bring),
      image: form.image,
      published: form.published,
    };

    setSaving(true);
    const { error } = isNew
      ? await supabase.from("trips").insert({ id: makeId(row.title, row.start_date), ...row })
      : await supabase.from("trips").update(row).eq("id", id);
    setSaving(false);

    if (error) {
      return setError(
        error.code === "23505"
          ? "There's already a trip with this name in the same month. Change the title a little."
          : error.message
      );
    }
    reloadSite();
    navigate("/admin");
  };

  if (loading) return <p className="text-center text-ink/60" role="status">Loading trip…</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-brand">
        <ArrowLeft className="h-4 w-4" />
        All trips
      </Link>
      <h1 className="mt-4 font-display text-3xl font-bold text-ink">
        {isNew ? "Add a trip" : "Edit trip"}
      </h1>

      <form onSubmit={onSubmit} className="mt-8 space-y-8">
        <section className="space-y-5 rounded-2xl bg-white p-6 shadow-card">
          <Field label="Trip name" htmlFor="title" hint="e.g. Lake Kivu Weekend Retreat">
            <Input id="title" required minLength={3} maxLength={120} value={form.title} onChange={(e) => set("title", e.target.value)} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Type" htmlFor="type">
              <Select id="type" value={form.type} onChange={(e) => set("type", e.target.value as TripType)}>
                {Object.entries(TRIP_TYPE_LABEL).map(([v, label]) => (
                  <option key={v} value={v}>{label}</option>
                ))}
              </Select>
            </Field>
            <Field label="Difficulty" htmlFor="level">
              <Select id="level" value={form.level} onChange={(e) => set("level", e.target.value as TripRow["level"])}>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </Select>
            </Field>
            <Field label="Start date" htmlFor="start">
              <Input id="start" type="date" required value={form.start_date} onChange={(e) => set("start_date", e.target.value)} />
            </Field>
            <Field label="End date" htmlFor="end" optional hint="Leave empty for a one-day trip.">
              <Input id="end" type="date" min={form.start_date || undefined} value={form.end_date} onChange={(e) => set("end_date", e.target.value)} />
            </Field>
            <Field label="Where" htmlFor="location" hint="e.g. Rubavu, Lake Kivu">
              <Input id="location" required value={form.location} onChange={(e) => set("location", e.target.value)} />
            </Field>
            <Field label="Meeting point and time" htmlFor="meeting" hint="e.g. Kigali Convention Centre, 7:00 am">
              <Input id="meeting" required value={form.meeting_point} onChange={(e) => set("meeting_point", e.target.value)} />
            </Field>
          </div>
        </section>

        <section className="grid gap-5 rounded-2xl bg-white p-6 shadow-card sm:grid-cols-3">
          <Field label="Price per person (RWF)" htmlFor="price">
            <Input id="price" type="number" inputMode="numeric" min={0} step={500} required value={form.price_rwf} onChange={(e) => set("price_rwf", e.target.value)} />
          </Field>
          <Field label="Total spots" htmlFor="capacity">
            <Input id="capacity" type="number" inputMode="numeric" min={1} required value={form.capacity} onChange={(e) => set("capacity", e.target.value)} />
          </Field>
          <Field label="Already booked" htmlFor="booked">
            <Input id="booked" type="number" inputMode="numeric" min={0} value={form.booked} onChange={(e) => set("booked", e.target.value)} />
          </Field>
        </section>

        <section className="space-y-5 rounded-2xl bg-white p-6 shadow-card">
          <Field label="Short description" htmlFor="summary" hint="Two or three sentences shown on the trip page.">
            <Textarea id="summary" required rows={4} value={form.summary} onChange={(e) => set("summary", e.target.value)} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="What's included" htmlFor="included" hint="One item per line.">
              <Textarea id="included" rows={5} value={form.included} onChange={(e) => set("included", e.target.value)} placeholder={"Return transport\nGuide\nLunch"} />
            </Field>
            <Field label="What to bring" htmlFor="bring" hint="One item per line.">
              <Textarea id="bring" rows={5} value={form.bring} onChange={(e) => set("bring", e.target.value)} placeholder={"Comfortable shoes\nWater\nA light jacket"} />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-card">
          <p className="text-sm font-semibold text-ink">Photo</p>
          <div className="mt-3 grid gap-5 sm:grid-cols-[220px_1fr]">
            <img src={form.image} alt="" className="aspect-[16/10] w-full rounded-xl bg-ink/5 object-cover" />
            <div className="space-y-4">
              <Field label="Pick one from the site" htmlFor="photo">
                <Select id="photo" value={isSitePhoto ? form.image : ""} onChange={(e) => e.target.value && set("image", e.target.value)}>
                  {!isSitePhoto && <option value="">Uploaded photo</option>}
                  {SITE_PHOTOS.map((a) => (
                    <optgroup key={a.album} label={a.album}>
                      {a.photos.map((p) => (
                        <option key={p.src} value={p.src}>{p.caption}</option>
                      ))}
                    </optgroup>
                  ))}
                </Select>
              </Field>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink hover:border-brand hover:text-brand">
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading…" : "Or upload a new photo"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={uploading} onChange={onUpload} />
                </label>
                <p className="mt-1.5 text-xs text-ink/50">JPG, PNG or WebP. It's resized automatically.</p>
              </div>
            </div>
          </div>
        </section>

        <label className="flex items-start gap-3 rounded-2xl bg-white p-6 shadow-card">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-brand" checked={form.published} onChange={(e) => set("published", e.target.checked)} />
          <span>
            <span className="block font-semibold text-ink">Show on the website</span>
            <span className="text-sm text-ink/60">Untick to save it as a draft that only admins can see.</span>
          </span>
        </label>

        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" size="lg">
            <Link to="/admin">Cancel</Link>
          </Button>
          <Button type="submit" size="lg" disabled={saving || uploading}>
            {saving ? "Saving…" : isNew ? "Add trip" : "Save changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default function AdminTripFormPage() {
  return (
    <AdminGate>
      <TripForm />
    </AdminGate>
  );
}
