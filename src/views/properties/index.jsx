import { Tabs } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import PropertyList from './property-list';
import PropertyRequestList from './property-request-list';

export default function Products() {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <Tabs
      defaultActiveKey={location.state?.tab || 'list'}
      destroyInactiveTabPane
    >
      <Tabs.TabPane key='list' tab={t('property.list')}>
        <PropertyList />
      </Tabs.TabPane>
      <Tabs.TabPane key='request' tab={t('requests')}>
        <PropertyRequestList />
      </Tabs.TabPane>
    </Tabs>
  );
}
