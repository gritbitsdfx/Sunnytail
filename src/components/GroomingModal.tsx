import { FormEvent, useEffect, useState } from 'react';
import { GROOMING_SERVICES } from '../data/storeData';
import { GroomingReservation, GroomingService } from '../types/store';

interface GroomingModalProps {
  isOpen: boolean;
  initialService?: GroomingService | null;
  onClose: () => void;
  onConfirmReservation: (reservation: GroomingReservation) => void;
}

const TIME_SLOTS = ['9:30 AM', '11:00 AM', '1:30 PM', '3:00 PM', '4:30 PM'];

export function GroomingModal({
  isOpen,
  initialService,
  onClose,
  onConfirmReservation,
}: GroomingModalProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(GROOMING_SERVICES[0].id);
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [petName, setPetName] = useState('');
  const [date, setDate] = useState('Sat, Dec 5');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [ownerName, setOwnerName] = useState('');
  const [ownerContact, setOwnerContact] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<GroomingReservation | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        setSelectedServiceId(initialService.id);
        setPetType(initialService.petType === 'cat' ? 'cat' : 'dog');
      }
      setConfirmed(null);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeService =
    GROOMING_SERVICES.find((s) => s.id === selectedServiceId) ?? GROOMING_SERVICES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const reservation: GroomingReservation = {
      id: `GRM-${Math.floor(100 + Math.random() * 900)}`,
      serviceTitle: activeService.title,
      price: activeService.price,
      duration: activeService.duration,
      petName: petName.trim() || 'Your pet',
      petType,
      date,
      timeSlot,
      ownerName: ownerName.trim(),
      ownerContact: ownerContact.trim(),
      notes: notes.trim(),
    };
    setConfirmed(reservation);
    onConfirmReservation(reservation);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a Grooming Slot"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-5 bg-light-primary-container text-light-on-primary flex items-center justify-between">
          <div>
            <p className="font-label text-label-sm text-light-on-primary-container">
              418 Maplewood Ave · Open Tue–Sun
            </p>
            <h2 className="font-headline text-headline-sm text-light-on-primary">
              Reserve a One-on-One Grooming Slot
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close grooming booking"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary/80 cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {confirmed ? (
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    event_available
                  </span>
                </span>
                <div>
                  <p className="font-mono text-mono-sm text-light-secondary">
                    Appointment #{confirmed.id}
                  </p>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Quiet studio slot reserved for {confirmed.petName}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4">
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">Service</p>
                  <p className="font-title text-title-md text-light-on-surface">
                    {confirmed.serviceTitle} ({confirmed.duration})
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Date &amp; Time
                  </p>
                  <p className="font-title text-title-md text-light-on-surface">
                    {confirmed.date} · {confirmed.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">Pet</p>
                  <p className="font-body text-body-md text-light-on-surface">
                    {confirmed.petName} ({confirmed.petType === 'cat' ? 'Cat' : 'Dog'})
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Session Rate
                  </p>
                  <p className="font-mono text-title-md text-light-primary tabular-nums">
                    ${confirmed.price.toFixed(2)}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                Pay in person after the session. Please arrive 5 minutes early so{' '}
                {confirmed.petName} can sniff around our calm lobby before meeting their stylist.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant mb-2">
                  1. Choose Grooming Session
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {GROOMING_SERVICES.map((service) => {
                    const active = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setSelectedServiceId(service.id);
                          if (service.petType === 'cat') setPetType('cat');
                          if (service.petType === 'dog') setPetType('dog');
                        }}
                        className={`rounded-lg p-3.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-light-primary bg-light-surface-variant/60'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                        }`}
                      >
                        <p className="font-title text-title-md text-light-on-surface">
                          {service.title}
                        </p>
                        <p className="font-mono text-mono-sm text-light-primary tabular-nums mt-0.5">
                          {service.duration} · ${service.price}
                        </p>
                      </button>
                    );
                  })}
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  {activeService.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Pet&apos;s Name
                  </label>
                  <input
                    type="text"
                    required
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Milo"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Pet Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPetType('dog')}
                      className={`rounded-md py-2.5 font-label text-label-lg border cursor-pointer ${
                        petType === 'dog'
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                      }`}
                    >
                      Dog
                    </button>
                    <button
                      type="button"
                      onClick={() => setPetType('cat')}
                      className={`rounded-md py-2.5 font-label text-label-lg border cursor-pointer ${
                        petType === 'cat'
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                      }`}
                    >
                      Cat
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Preferred Day
                  </label>
                  <select
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="Thu, Dec 3">Thu, Dec 3</option>
                    <option value="Fri, Dec 4">Fri, Dec 4</option>
                    <option value="Sat, Dec 5">Sat, Dec 5</option>
                    <option value="Sun, Dec 6">Sun, Dec 6</option>
                    <option value="Tue, Dec 8">Tue, Dec 8</option>
                  </select>
                </div>

                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Available Time Slot
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-full px-3 py-1.5 font-mono text-mono-sm cursor-pointer transition-colors ${
                          timeSlot === slot
                            ? 'bg-light-primary text-light-on-primary'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerContact}
                    onChange={(e) => setOwnerContact(e.target.value)}
                    placeholder="(555) 234-8910"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Coat or Comfort Notes (optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Shy around clippers, prefers low-heat towel dry"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-2.5 font-label text-label-lg hover:bg-light-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Confirm Reservation · ${activeService.price}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
