import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { useState } from 'react';

type FormData = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
};

export const Reservation = () => {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus('idle');

    const { error } = await supabase.from('reservations').insert({
      name: data.name,
      phone: data.phone,
      date: data.date,
      time: data.time,
      guests: data.guests,
      notes: data.notes,
    });

    if (error) {
      setStatus('error');
      console.error('Reservation insert failed:', error.message);
    } else {
      setStatus('success');
      reset();
    }
  };

  return (
    <section id="reservation" className="py-24 bg-secondary-black relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-primary-gold uppercase tracking-widest text-sm font-medium mb-4">Reservasi</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-primary-cream">
            Book Your <span className="italic text-primary-gold">Table</span>
          </h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-primary-cream">Nama Lengkap</label>
                <input
                  {...register('name', { required: 'Nama wajib diisi' })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors"
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-red-400 text-xs">{errors.name.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary-cream">Nomor Telepon</label>
                <input
                  {...register('phone', { required: 'Nomor telepon wajib diisi' })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors"
                  placeholder="+62..."
                />
                {errors.phone && <span className="text-red-400 text-xs">{errors.phone.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary-cream">Tanggal</label>
                <input
                  type="date"
                  {...register('date', { required: 'Tanggal wajib diisi' })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors"
                />
                {errors.date && <span className="text-red-400 text-xs">{errors.date.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary-cream">Waktu</label>
                <select
                  {...register('time', { required: 'Waktu wajib diisi' })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors appearance-none"
                >
                  <option value="" className="bg-secondary-black">Pilih Waktu</option>
                  <option value="11:00" className="bg-secondary-black">11:00</option>
                  <option value="12:00" className="bg-secondary-black">12:00</option>
                  <option value="13:00" className="bg-secondary-black">13:00</option>
                  <option value="18:00" className="bg-secondary-black">18:00</option>
                  <option value="19:00" className="bg-secondary-black">19:00</option>
                  <option value="20:00" className="bg-secondary-black">20:00</option>
                </select>
                {errors.time && <span className="text-red-400 text-xs">{errors.time.message}</span>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-primary-cream">Jumlah Tamu</label>
                <select
                  {...register('guests', { required: 'Jumlah tamu wajib diisi' })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors appearance-none"
                >
                  <option value="2" className="bg-secondary-black">2 Orang</option>
                  <option value="4" className="bg-secondary-black">4 Orang</option>
                  <option value="6" className="bg-secondary-black">6 Orang</option>
                  <option value="8" className="bg-secondary-black">8 Orang</option>
                  <option value="10" className="bg-secondary-black">10+ Orang</option>
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-primary-cream">Catatan Khusus</label>
                <textarea
                  {...register('notes')}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-gold focus:ring-1 focus:ring-primary-gold transition-colors"
                  placeholder="Alergi, request khusus, dll..."
                />
              </div>
            </div>

            {status === 'success' && (
              <div className="p-4 bg-green-900/40 border border-green-500/30 rounded-lg text-green-300 text-sm text-center">
                ✓ Reservasi berhasil dikirim! Kami akan menghubungi Anda segera.
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-900/40 border border-red-500/30 rounded-lg text-red-300 text-sm text-center">
                ✕ Gagal mengirim reservasi. Silakan coba lagi nanti.
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Mengirim...' : 'Konfirmasi Reservasi'}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
