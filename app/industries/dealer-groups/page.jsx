import Industry from '@/components/Industry';
import ReadsDealer from '@/components/gen/ReadsDealer';
import IdeasDealer from '@/components/gen/IdeasDealer';
import JourneyDealer from '@/components/gen/JourneyDealer';

export const metadata = {
  title: 'ArcFolios for Automotive Dealer Groups',
  description: 'ArcFolios turns ideas from every store in the group into evidence-backed cases, so group leadership can see what recurs and where to invest first.',
  alternates: { canonical: '/industries/dealer-groups' },
};

export default function DealerGroups() {
  return (
    <Industry eyebrow="Automotive dealer groups" title="Ideas from every store, turned into decisions."
      sub="Frontline staff see what customers experience every day. ArcFolios turns their suggestions into cases group leadership can act on, and shows which ideas recur across stores."
      Reads={ReadsDealer} Ideas={IdeasDealer} Journey={JourneyDealer} ready="Set up for dealer groups in a few guided screens." />
  );
}
