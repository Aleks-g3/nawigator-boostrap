import { Tab, Tabs } from 'react-bootstrap';
import type { GalleryTab } from '../data/site';
import { MyGallery } from './MyGallery';

interface CustomTabsProps {
  tabs: GalleryTab[];
}

export function CustomTabs({ tabs }: CustomTabsProps) {
  return (
    <Tabs defaultActiveKey="rooms" fill>
      {tabs.map((tab) => (
        <Tab
          key={tab.key}
          eventKey={tab.key}
          title={tab.title}
          mountOnEnter
        >
          <MyGallery photos={tab.photos} title={tab.title} />
        </Tab>
      ))}
    </Tabs>
  );
}
