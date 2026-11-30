export type PillarSlug =
  | 'plumbing-service'
  | 'heating-service'
  | 'cooling-service'
  | 'residential-service'
  | 'commercial-service'
  | 'maintenance-service';

export type RouteType =
  | 'Pillar Hub'
  | 'Service Page'
  | 'Brand / Equipment Page'
  | 'Resource / Guide';

export interface LocationRoute {
  Route_ID: string;
  Region: string;
  Municipality_or_Borough: string;
  Location_Name: string;
  Page_Type: string;
  Region_Slug: string;
  Municipality_Slug: string;
  Location_Slug: string;
  Dynamic_Route_Pattern: string;
  Target_URL_Path: string;
  Slug_Conflict_Flag: string;
  Legacy_URL_Match: string;
  Redirect_301_Required: string;
  SEO_Title_Template: string;
  Meta_Description_Template: string;
  H1_Heading_Template: string;
  Primary_Keyword: string;
  Image_Filename: string;
  Image_Folder_Path: string;
  Image_Full_Path: string;
  Image_Public_Path: string;
  Image_ALT_Text: string;
  Image_Title_Attribute: string;
  Image_Status: string;
  Banner_H1_Headline: string;
  Banner_Subheadline: string;
  Banner_Primary_CTA: string;
  Intro_Section_Brief: string;
  Featured_Service_Slugs: string;
  Assigned_Review_ID: string;
  Testimonial_Status: string;
  Sitemap_Parent_URL: string;
  Sitemap_Internal_Links_Scope: string;
  Contact_Section_Heading: string;
  Contact_Preselected_Area: string;
  Page_Sections_Blueprint: string;
  Page_Status: string;
  Content_Status: string;
  SEO_QA_Status: string;
  Indexed_Status: string;
  Notes?: string;
}

export interface ServiceRoute {
  Service_ID: string;
  Primary_Pillar: string;
  Pillar_Slug: PillarSlug;
  Subcategory: string;
  Service_Name: string;
  Service_Slug: string;
  Canonical_URL_Path: string;
  Route_Type: RouteType;
  Cross_Listed_In_Pillars: string;
  SEO_Title: string;
  Meta_Description: string;
  H1_Heading: string;
  Primary_Keyword: string;
  Image_Filename: string;
  Image_Folder_Path: string;
  Image_Full_Path: string;
  Image_Public_Path: string;
  Image_ALT_Text: string;
  Image_Status: string;
  Page_Status: string;
  Owner_Approval?: string;
}

export interface NavigationItem {
  Menu_Item_ID: string;
  Menu_Pillar: string;
  Menu_Subcategory: string;
  Menu_Label: string;
  Canonical_URL_Path: string;
  Is_Canonical_Location: string;
  SEO_Link_Rel: string;
}

export interface ClientTestimonial {
  Review_ID: string;
  Client_Approval_Status: string;
  Review_Source: string;
  Source_Verification_URL: string;
  Reviewer_Display_Name: string;
  City_or_Neighborhood: string;
  Municipality_or_Borough: string;
  Region: string;
  Mapped_Route_ID: string;
  Fallback_Scope: string;
  Service_Performed: string;
  Star_Rating: number | string;
  Review_Date: string;
  Verbatim_Client_Review_Text: string;
  Owner_Signoff_Notes?: string;
}

export interface RedirectRule {
  source: string;
  destination: string;
  permanent: boolean;
  reason?: string;
}
