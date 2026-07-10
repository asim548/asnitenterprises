import Image from 'next/image';
import Link from 'next/link';
import { User, Mail, Globe, ExternalLink, Code2 } from 'lucide-react';

function SocialLinks({ email, linkedin, portfolio, className = '' }) {
  if (!email && !linkedin && !portfolio) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {email && (
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 hover:bg-gold-500/20 hover:text-gold-400 transition-colors"
        >
          <Mail className="w-3.5 h-3.5" />
          Email
        </a>
      )}
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 hover:bg-gold-500/20 hover:text-gold-400 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          LinkedIn
        </a>
      )}
      {portfolio && (
        <a
          href={portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 hover:bg-gold-500/20 hover:text-gold-400 transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          Portfolio
        </a>
      )}
    </div>
  );
}

function Avatar({ image, name, size = 'md', isCEO = false }) {
  const sizeClasses = {
    sm: 'w-14 h-14',
    md: 'w-20 h-20',
    lg: 'w-32 h-32 lg:w-40 lg:h-40',
  };

  if (image) {
    return (
      <div className={`${sizeClasses[size]} rounded-full overflow-hidden shrink-0 ring-4 ${isCEO ? 'ring-gold-500/40' : 'ring-navy-100'} shadow-lg`}>
        <Image
          src={image}
          alt={name}
          width={160}
          height={160}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-navy-50 flex items-center justify-center shrink-0`}>
      <User className={`${size === 'lg' ? 'w-16 h-16' : size === 'md' ? 'w-10 h-10' : 'w-7 h-7'} text-navy-500`} />
    </div>
  );
}

export default function TeamCard({ name, position, expertise, image, isCEO = false, email, linkedin, portfolio }) {
  if (isCEO) {
    return (
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 rounded-2xl p-8 lg:p-10 text-white col-span-full shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative flex flex-col lg:flex-row gap-8 items-start lg:items-center">
          <Avatar image={image} name={name} size="lg" isCEO />
          <div className="flex-1">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-gold-400 mb-2 bg-gold-500/10 px-3 py-1 rounded-full">
              Chief Executive Officer
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">{name}</h2>
            <p className="text-gold-400 text-sm mb-4">{position}</p>
            <p className="text-gray-300 leading-relaxed max-w-3xl mb-6">{expertise}</p>
            <SocialLinks email={email} linkedin={linkedin} portfolio={portfolio} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:border-gold-500/30 hover:-translate-y-1 transition-all duration-300 group">
      <Avatar image={image} name={name} size="sm" />
      <h3 className="text-lg font-semibold text-navy-700 mb-1 mt-4 group-hover:text-navy-900 transition-colors">{name}</h3>
      <p className="text-sm text-gold-600 font-medium mb-3">{position}</p>
      <p className="text-sm text-gray-600 leading-relaxed">{expertise}</p>
    </div>
  );
}

export function TechTeamCard({ name, position, expertise, image, email, phone, location, links = {} }) {
  const linkItems = [
    { key: 'github', label: 'GitHub', href: links.github },
    { key: 'linkedin', label: 'LinkedIn', href: links.linkedin },
    { key: 'portfolio', label: 'Portfolio', href: links.portfolio },
    { key: 'fiverr', label: 'Fiverr', href: links.fiverr },
    { key: 'upwork', label: 'Upwork', href: links.upwork },
  ].filter((item) => item.href);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-navy-700 to-navy-900 px-8 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gold-500/15 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-gold-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400/80">
              Website Powered By
            </p>
            <p className="text-white text-sm font-medium">Design · Development · Deployment</p>
          </div>
        </div>
      </div>
      <div className="p-8 lg:p-10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-36 h-36 rounded-2xl overflow-hidden shrink-0 ring-4 ring-gold-500/20 shadow-lg">
            <Image
              src={image}
              alt={name}
              width={144}
              height={144}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-navy-700 mb-1">{name}</h2>
            <p className="text-gold-600 font-medium text-sm mb-4">{position}</p>
            <p className="text-gray-600 leading-relaxed mb-5">{expertise}</p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-5">
              {email && (
                <a href={`mailto:${email}`} className="hover:text-gold-600 transition-colors">
                  {email}
                </a>
              )}
              {phone && <span>{phone}</span>}
              {location && <span>{location}</span>}
            </div>

            <div className="flex flex-wrap gap-2">
              {linkItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-navy-700 text-white hover:bg-navy-900 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
