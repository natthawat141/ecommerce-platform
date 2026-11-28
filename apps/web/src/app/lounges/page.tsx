'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { ConciergeBookingSchema } from '@vmi/contracts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useI18n } from '@/features/i18n/i18n-context';
import { cn } from '@/lib/utils';

const TIME_SLOTS = ['11:00', '14:00', '16:30', '18:30'] as const;

export default function LoungesPage() {
  const { locale } = useI18n();
  const [lounge, setLounge] = useState('Bangkok · Gaysorn Amarin');
  const [bookingDate, setBookingDate] = useState('2026-12-05');
  const [timeSlot, setTimeSlot] = useState<string>('14:00');
  const [tastingFocus, setTastingFocus] = useState('Signature Reserve Tasting');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [appointmentRef, setAppointmentRef] = useState<string | null>(null);

  const lounges = [
    {
      region: locale === 'th' ? 'แฟลกชิปประเทศไทย' : 'Thailand Flagship',
      city: 'Bangkok · Gaysorn Amarin',
      image: '/images/world-boutique.jpg',
      address: 'Level 2, Private Sanctuary Wing, 496–502 Ploenchit Rd, Pathum Wan, Bangkok 10330',
      hours: 'Daily 10:30 – 20:30 ICT',
      phone: '+66 2 019 1924',
      services: locale === 'th' ? ['ห้องชิมส่วนตัว', 'คลังรับสินค้า 4–8°C'] : ['Private Tasting Bar', '4–8°C Vault Pickup'],
    },
    {
      region: 'Asia Pacific',
      city: 'Singapore · Marina Bay',
      image: '/images/world-concierge.jpg',
      address: '2 Bayfront Avenue, Canal Level B1-18, Singapore 018972',
      hours: 'Daily 11:00 – 21:00 SGT',
      phone: '+65 6688 1924',
      services: locale === 'th' ? ['ที่ปรึกษาสารบำรุง', 'จัดชุดของขวัญองค์กร'] : ['Sommelier Advisory', 'Bespoke Gifting'],
    },
    {
      region: 'Europe',
      city: 'Zurich · Bahnhofstrasse',
      image: '/images/banner-maison.jpg',
      address: 'Bahnhofstrasse 54, 8001 Zürich, Switzerland',
      hours: 'Mon–Sat 10:00 – 18:30 CET',
      phone: '+41 44 819 1924',
      services: locale === 'th' ? ['นิทรรศการสูตรสกัดเย็น', 'ชิมล็อตคัดพิเศษ'] : ['Formulation Archive', 'Limited Harvest Tasting'],
    },
  ];

  const handleSelectSalon = (city: string) => {
    setLounge(city);
    setAppointmentRef(null);
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const composedNotes = `${bookingDate} · ${timeSlot} · ${tastingFocus}${notes.trim() ? ` — ${notes.trim()}` : ''}`;
    const parsed = ConciergeBookingSchema.safeParse({
      lounge,
      guestName,
      guestEmail,
      notes: composedNotes,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? 'Please check booking details');
      return;
    }
    const refCode = `VMI-APT-${String(Date.now()).slice(-6)}`;
    setAppointmentRef(refCode);
    toast.success(
      locale === 'th'
        ? `ยืนยันการนัดหมายที่ ${lounge} (${refCode})`
        : `Appointment confirmed for ${lounge} (${refCode})`,
    );
  };

  return (
    <div className="flex flex-col bg-background">
      {/* Calm Flagship Boutique Hero */}
      <section className="relative h-[360px] overflow-hidden bg-[#0d1d28] md:h-[440px]">
        <img
          src="/images/hero-boutique.jpg"
          alt="VMI Tasting Lounges"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0,20,32,0.22) 0%, rgba(0,20,32,0.8) 100%)',
          }}
        />
        <div className="vmi-wrapper relative z-10 flex h-full flex-col justify-end pb-11 text-white">
          <span className="text-label-luxury mb-2 text-white/80">
            {locale === 'th' ? 'เลานจ์ส่วนตัวและบริการผู้เชี่ยวชาญ' : 'PRIVATE SALONS & CONCIERGE'}
          </span>
          <h1 className="text-serif-large text-white">
            {locale === 'th' ? 'เลานจ์และจุดบริการ VMI' : 'Tasting Lounges & Concierge'}
          </h1>
        </div>
      </section>

      {/* Flagship Salons with Studio Photography */}
      <section className="bg-[#f7f7f7] py-14">
        <div className="vmi-wrapper grid grid-cols-1 gap-6 md:grid-cols-3">
          {lounges.map(b => {
            const isSelected = lounge === b.city;
            return (
              <article
                key={b.city}
                className={cn(
                  'flex flex-col justify-between border bg-white transition-colors duration-300',
                  isSelected ? 'border-primary' : 'border-[#e2e5e8]',
                )}
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#eeeeee]">
                    <img
                      src={b.image}
                      alt={b.city}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-7">
                    <span className="text-label-luxury text-primary/65">{b.region}</span>
                    <h2 className="text-serif-medium text-primary">{b.city}</h2>
                    <div className="flex flex-col gap-1.5 text-xs leading-relaxed text-[#5c6066]">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
                        <span>{b.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="size-3.5 shrink-0 text-primary/70" />
                        <span>{b.hours}</span>
                      </p>
                      <p className="flex items-center gap-2 font-medium text-primary">
                        <Phone className="size-3.5 shrink-0 text-primary/70" />
                        <span>{b.phone}</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {b.services.map(svc => (
                        <span
                          key={svc}
                          className="border border-[#e2e5e8] px-2.5 py-1 text-[10.5px] font-medium text-primary"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#eeeeee] px-7 py-4">
                  <Button
                    type="button"
                    variant={isSelected ? 'default' : 'outline'}
                    className="h-10 w-full text-[11px] font-medium tracking-[0.12em] uppercase"
                    onClick={() => handleSelectSalon(b.city)}
                  >
                    {isSelected
                      ? locale === 'th' ? 'เลือกสาขานี้อยู่' : 'Selected Lounge'
                      : locale === 'th' ? 'นัดหมายสาขานี้' : 'Select Lounge'}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Private Appointment Booking Section */}
      <section id="booking-form" className="vmi-wrapper grid grid-cols-1 items-start gap-12 py-16 pb-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-5">
          <span className="text-label-luxury text-primary/65">
            {locale === 'th' ? 'นัดหมายชิมสูตรเฉพาะบุคคล' : 'PRIVATE TASTING APPOINTMENT'}
          </span>
          <h2 className="text-serif-medium text-primary">
            {locale === 'th' ? 'ปรึกษาผู้เชี่ยวชาญด้านสารสกัด' : 'Request a Wellness Sommelier Consultation'}
          </h2>
          <p className="leading-relaxed text-[#4f5358]">
            {locale === 'th'
              ? 'สัมผัสประสบการณ์ชิมเครื่องดื่มบำรุงสุขภาพสกัดเย็นแบบส่วนตัว พร้อมคำแนะนำสูตรที่เหมาะสมกับเป้าหมายสุขภาพของคุณหรือจัดชุดของขวัญองค์กร'
              : 'Experience tailored tastings across Signature Reserve, Daily Vitality, and Skin Radiance inside our private salons, or curate bespoke executive gifting.'}
          </p>
          <div className="aspect-[4/3] overflow-hidden bg-[#eeeeee]">
            <img
              src="/images/world-concierge.jpg"
              alt="VMI Wellness Sommelier"
              className="size-full object-cover"
            />
          </div>
        </div>

        <div className="border border-[#e2e5e8] bg-[#fafafa] p-8 sm:p-10">
          {appointmentRef ? (
            <div className="flex flex-col items-start gap-5">
              <div className="inline-flex items-center gap-2 border border-primary/20 bg-white px-3 py-1.5 text-xs font-semibold text-primary">
                <CheckCircle2 className="size-4" />
                <span>{appointmentRef}</span>
              </div>
              <h3 className="text-serif-medium text-primary">
                {locale === 'th' ? 'บันทึกการนัดหมายเรียบร้อยแล้ว' : 'Private Consultation Confirmed'}
              </h3>
              <div className="grid w-full grid-cols-1 gap-3 border-y border-[#e2e5e8] py-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-[#5c6066]">{locale === 'th' ? 'สาขา' : 'Lounge'}</span>
                  <p className="mt-0.5 font-semibold text-primary">{lounge}</p>
                </div>
                <div>
                  <span className="text-[#5c6066]">{locale === 'th' ? 'วันและเวลา' : 'Date & Time'}</span>
                  <p className="mt-0.5 font-semibold text-primary">{bookingDate} · {timeSlot}</p>
                </div>
                <div>
                  <span className="text-[#5c6066]">{locale === 'th' ? 'โปรแกรมที่สนใจ' : 'Consultation Focus'}</span>
                  <p className="mt-0.5 font-semibold text-primary">{tastingFocus}</p>
                </div>
                <div>
                  <span className="text-[#5c6066]">{locale === 'th' ? 'ผู้เข้าชม' : 'Guest'}</span>
                  <p className="mt-0.5 font-semibold text-primary">{guestName} ({guestEmail})</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  type="button"
                  onClick={() => {
                    setAppointmentRef(null);
                    setGuestName('');
                    setGuestEmail('');
                    setNotes('');
                  }}
                >
                  {locale === 'th' ? 'จองนัดหมายเพิ่มเติม' : 'Book Another Session'}
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/collections">
                    {locale === 'th' ? 'ชมคอลเลกชันทั้งหมด' : 'Browse Collections'}
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-[#5c6066]">
                  {locale === 'th' ? 'สาขาที่ต้องการเข้าชม' : 'Preferred Lounge'}
                </Label>
                <Select value={lounge} onValueChange={setLounge}>
                  <SelectTrigger className="h-11 w-full bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Bangkok · Gaysorn Amarin">Bangkok · Gaysorn Amarin</SelectItem>
                      <SelectItem value="Singapore · Marina Bay">Singapore · Marina Bay</SelectItem>
                      <SelectItem value="Zurich · Bahnhofstrasse">Zurich · Bahnhofstrasse</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="bookingDate" className="text-xs text-[#5c6066]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" />
                      {locale === 'th' ? 'วันที่ต้องการเข้าชม' : 'Preferred Date'}
                    </span>
                  </Label>
                  <Input
                    id="bookingDate"
                    type="date"
                    required
                    value={bookingDate}
                    onChange={e => setBookingDate(e.target.value)}
                    className="h-11 bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-[#5c6066]">
                    {locale === 'th' ? 'รอบเวลาส่วนตัว' : 'Private Session Time'}
                  </Label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TIME_SLOTS.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={cn(
                          'h-11 cursor-pointer border text-xs font-medium transition-colors',
                          timeSlot === slot
                            ? 'border-primary bg-primary text-white'
                            : 'border-[#dcdcdc] bg-white text-primary hover:border-primary',
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-[#5c6066]">
                  {locale === 'th' ? 'โปรแกรมที่ต้องการรับคำปรึกษา' : 'Tasting Focus'}
                </Label>
                <Select value={tastingFocus} onValueChange={setTastingFocus}>
                  <SelectTrigger className="h-11 w-full bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Signature Reserve Tasting">
                        {locale === 'th' ? 'ชิมคอลเลกชัน Signature Reserve' : 'Signature Reserve Tasting'}
                      </SelectItem>
                      <SelectItem value="Daily Vitality & Skin Radiance">
                        {locale === 'th' ? 'โปรแกรม Daily Vitality & Skin Radiance' : 'Daily Vitality & Skin Radiance'}
                      </SelectItem>
                      <SelectItem value="Executive Gift Curation">
                        {locale === 'th' ? 'จัดชุดของขวัญองค์กรและผู้บริหาร' : 'Executive Gift Curation'}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="guestName" className="text-xs text-[#5c6066]">
                    {locale === 'th' ? 'ชื่อ-นามสกุล *' : 'Full Name *'}
                  </Label>
                  <Input
                    id="guestName"
                    required
                    value={guestName}
                    onChange={e => setGuestName(e.target.value)}
                    className="h-11 bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="guestEmail" className="text-xs text-[#5c6066]">
                    {locale === 'th' ? 'อีเมล *' : 'Email Address *'}
                  </Label>
                  <Input
                    id="guestEmail"
                    type="email"
                    required
                    value={guestEmail}
                    onChange={e => setGuestEmail(e.target.value)}
                    className="h-11 bg-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="notes" className="text-xs text-[#5c6066]">
                  {locale === 'th' ? 'ความต้องการเพิ่มเติม (ถ้ามี)' : 'Additional Notes (Optional)'}
                </Label>
                <Input
                  id="notes"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="h-11 bg-white"
                />
              </div>

              <Button type="submit" className="mt-2 h-12 w-full text-[12.5px] font-semibold">
                {locale === 'th' ? 'ยืนยันคำขอนัดหมายส่วนตัว' : 'Request Private Appointment'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
