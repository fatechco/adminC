// ** React Imports
import { lazy } from 'react';

const PropertyRoutes = [
  {
    path: 'properties',
    component: lazy(() => import('views/properties')),
  },
  {
    path: 'property/add',
    component: lazy(() => import('views/properties/properties-add')),
  },
  {
    path: 'property/:uuid',
    component: lazy(() => import('views/properties/property-edit')),
  },
  {
    path: 'property-clone/:uuid',
    component: lazy(() => import('views/properties/property-clone')),
  },
  {
    path: 'property/import',
    component: lazy(() => import('views/properties/property-import')),
  },
  {
    path: 'property-request/:id',
    component: lazy(() => import('views/properties/property-request-edit')),
  },
  {
    path: 'property-request-details/:id',
    component: lazy(() => import('views/properties/property-request-detail')),
  },
];

export default PropertyRoutes;
