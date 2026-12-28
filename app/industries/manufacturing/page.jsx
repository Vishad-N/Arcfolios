import Industry from '@/components/Industry';
import ReadsMfg from '@/components/gen/ReadsMfg';
import IdeasMfg from '@/components/gen/IdeasMfg';
import JourneyMfg from '@/components/gen/JourneyMfg';

export const metadata = {
  title: 'ArcFolios for Manufacturers and Suppliers',
  description: 'ArcFolios checks every idea from the plant floor to R&D against your own documents, the market and your strategy, so leaders can rank and decide.',
  alternates: { canonical: '/industries/manufacturing' },
};

export default function Manufacturing() {
  return (
    <Industry eyebrow="Manufacturers and suppliers" title="Every idea from the plant floor to R&D, checked and ranked." proof
      sub="Plant, engineering, quality, supply chain and office teams see problems first. ArcFolios turns their ideas into cases leaders can act on, and shows where two plants are solving the same problem."
      Reads={ReadsMfg} Ideas={IdeasMfg} Journey={JourneyMfg} ready="Set up for manufacturers in a few guided screens." />
  );
}
