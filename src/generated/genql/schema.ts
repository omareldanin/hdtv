// @ts-nocheck
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type Scalars = {
    Boolean: boolean,
    Date: any,
    Float: number,
    GraphQLBigInt: any,
    GraphQLStringOrFloat: any,
    Hash: any,
    ID: string,
    Int: number,
    JSON: any,
    String: string,
}

export type EventEnum = 'create' | 'delete' | 'update'

export interface Mutation {
    create_banners_item: (banners | null)
    create_banners_items: banners[]
    create_categories_item: (categories | null)
    create_categories_items: categories[]
    create_courses_bundles_courses_item: (courses_bundles_courses | null)
    create_courses_bundles_courses_items: courses_bundles_courses[]
    create_courses_bundles_directus_users_item: (courses_bundles_directus_users | null)
    create_courses_bundles_directus_users_items: courses_bundles_directus_users[]
    create_courses_bundles_item: (courses_bundles | null)
    create_courses_bundles_items: courses_bundles[]
    create_courses_item: (courses | null)
    create_courses_items: courses[]
    create_home_page_categories_item: (home_page_categories | null)
    create_home_page_categories_items: home_page_categories[]
    create_instructors_item: (instructors | null)
    create_instructors_items: instructors[]
    create_organizations_item: (organizations | null)
    create_organizations_items: organizations[]
    create_subscription_packages_item: (subscription_packages | null)
    create_subscription_packages_items: subscription_packages[]
    delete_banners_item: (delete_one | null)
    delete_banners_items: (delete_many | null)
    delete_categories_item: (delete_one | null)
    delete_categories_items: (delete_many | null)
    delete_courses_bundles_courses_item: (delete_one | null)
    delete_courses_bundles_courses_items: (delete_many | null)
    delete_courses_bundles_directus_users_item: (delete_one | null)
    delete_courses_bundles_directus_users_items: (delete_many | null)
    delete_courses_bundles_item: (delete_one | null)
    delete_courses_bundles_items: (delete_many | null)
    delete_courses_item: (delete_one | null)
    delete_courses_items: (delete_many | null)
    delete_home_page_categories_item: (delete_one | null)
    delete_home_page_categories_items: (delete_many | null)
    delete_instructors_item: (delete_one | null)
    delete_instructors_items: (delete_many | null)
    delete_organizations_item: (delete_one | null)
    delete_organizations_items: (delete_many | null)
    delete_subscription_packages_item: (delete_one | null)
    delete_subscription_packages_items: (delete_many | null)
    update_banners_batch: banners[]
    update_banners_item: (banners | null)
    update_banners_items: banners[]
    update_categories_batch: categories[]
    update_categories_item: (categories | null)
    update_categories_items: categories[]
    update_courses_batch: courses[]
    update_courses_bundles_batch: courses_bundles[]
    update_courses_bundles_courses_batch: courses_bundles_courses[]
    update_courses_bundles_courses_item: (courses_bundles_courses | null)
    update_courses_bundles_courses_items: courses_bundles_courses[]
    update_courses_bundles_directus_users_batch: courses_bundles_directus_users[]
    update_courses_bundles_directus_users_item: (courses_bundles_directus_users | null)
    update_courses_bundles_directus_users_items: courses_bundles_directus_users[]
    update_courses_bundles_item: (courses_bundles | null)
    update_courses_bundles_items: courses_bundles[]
    update_courses_item: (courses | null)
    update_courses_items: courses[]
    update_home_page: (home_page | null)
    update_home_page_categories_batch: home_page_categories[]
    update_home_page_categories_item: (home_page_categories | null)
    update_home_page_categories_items: home_page_categories[]
    update_instructors_batch: instructors[]
    update_instructors_item: (instructors | null)
    update_instructors_items: instructors[]
    update_metrics: (metrics | null)
    update_organizations_batch: organizations[]
    update_organizations_item: (organizations | null)
    update_organizations_items: organizations[]
    update_subscription_packages_batch: subscription_packages[]
    update_subscription_packages_item: (subscription_packages | null)
    update_subscription_packages_items: subscription_packages[]
    __typename: 'Mutation'
}

export interface Query {
    banners: banners[]
    banners_aggregated: banners_aggregated[]
    banners_by_id: (banners | null)
    banners_by_version: (version_banners | null)
    categories: categories[]
    categories_aggregated: categories_aggregated[]
    categories_by_id: (categories | null)
    categories_by_version: (version_categories | null)
    courses: courses[]
    courses_aggregated: courses_aggregated[]
    courses_bundles: courses_bundles[]
    courses_bundles_aggregated: courses_bundles_aggregated[]
    courses_bundles_by_id: (courses_bundles | null)
    courses_bundles_by_version: (version_courses_bundles | null)
    courses_bundles_courses: courses_bundles_courses[]
    courses_bundles_courses_aggregated: courses_bundles_courses_aggregated[]
    courses_bundles_courses_by_id: (courses_bundles_courses | null)
    courses_bundles_courses_by_version: (version_courses_bundles_courses | null)
    courses_bundles_directus_users: courses_bundles_directus_users[]
    courses_bundles_directus_users_aggregated: courses_bundles_directus_users_aggregated[]
    courses_bundles_directus_users_by_id: (courses_bundles_directus_users | null)
    courses_bundles_directus_users_by_version: (version_courses_bundles_directus_users | null)
    courses_by_id: (courses | null)
    courses_by_version: (version_courses | null)
    home_page: (home_page | null)
    home_page_by_version: (version_home_page | null)
    home_page_categories: home_page_categories[]
    home_page_categories_aggregated: home_page_categories_aggregated[]
    home_page_categories_by_id: (home_page_categories | null)
    home_page_categories_by_version: (version_home_page_categories | null)
    instructors: instructors[]
    instructors_aggregated: instructors_aggregated[]
    instructors_by_id: (instructors | null)
    instructors_by_version: (version_instructors | null)
    metrics: (metrics | null)
    metrics_by_version: (version_metrics | null)
    organizations: organizations[]
    organizations_aggregated: organizations_aggregated[]
    organizations_by_id: (organizations | null)
    organizations_by_version: (version_organizations | null)
    subscription_packages: subscription_packages[]
    subscription_packages_aggregated: subscription_packages_aggregated[]
    subscription_packages_by_id: (subscription_packages | null)
    subscription_packages_by_version: (version_subscription_packages | null)
    __typename: 'Query'
}

export interface Subscription {
    banners_mutated: (banners_mutated | null)
    categories_mutated: (categories_mutated | null)
    courses_bundles_courses_mutated: (courses_bundles_courses_mutated | null)
    courses_bundles_directus_users_mutated: (courses_bundles_directus_users_mutated | null)
    courses_bundles_mutated: (courses_bundles_mutated | null)
    courses_mutated: (courses_mutated | null)
    directus_access_mutated: (directus_access_mutated | null)
    directus_activity_mutated: (directus_activity_mutated | null)
    directus_comments_mutated: (directus_comments_mutated | null)
    directus_dashboards_mutated: (directus_dashboards_mutated | null)
    directus_files_mutated: (directus_files_mutated | null)
    directus_flows_mutated: (directus_flows_mutated | null)
    directus_folders_mutated: (directus_folders_mutated | null)
    directus_notifications_mutated: (directus_notifications_mutated | null)
    directus_operations_mutated: (directus_operations_mutated | null)
    directus_panels_mutated: (directus_panels_mutated | null)
    directus_permissions_mutated: (directus_permissions_mutated | null)
    directus_policies_mutated: (directus_policies_mutated | null)
    directus_presets_mutated: (directus_presets_mutated | null)
    directus_revisions_mutated: (directus_revisions_mutated | null)
    directus_roles_mutated: (directus_roles_mutated | null)
    directus_settings_mutated: (directus_settings_mutated | null)
    directus_shares_mutated: (directus_shares_mutated | null)
    directus_translations_mutated: (directus_translations_mutated | null)
    directus_users_mutated: (directus_users_mutated | null)
    directus_versions_mutated: (directus_versions_mutated | null)
    directus_webhooks_mutated: (directus_webhooks_mutated | null)
    home_page_categories_mutated: (home_page_categories_mutated | null)
    home_page_mutated: (home_page_mutated | null)
    instructors_mutated: (instructors_mutated | null)
    metrics_mutated: (metrics_mutated | null)
    organizations_mutated: (organizations_mutated | null)
    subscription_packages_mutated: (subscription_packages_mutated | null)
    __typename: 'Subscription'
}

export interface banners {
    banner_image: (directus_files | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    display_order: (Scalars['Int'] | null)
    end_date: (Scalars['Date'] | null)
    end_date_func: (datetime_functions | null)
    id: Scalars['ID']
    is_active: (Scalars['Boolean'] | null)
    link_url: (Scalars['String'] | null)
    position: (Scalars['String'] | null)
    size: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    start_date_func: (datetime_functions | null)
    status: (Scalars['String'] | null)
    target_blank: Scalars['Boolean']
    title_ar: Scalars['String']
    title_en: Scalars['String']
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'banners'
}

export interface banners_aggregated {
    avg: (banners_aggregated_fields | null)
    avgDistinct: (banners_aggregated_fields | null)
    count: (banners_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (banners_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (banners_aggregated_fields | null)
    min: (banners_aggregated_fields | null)
    sum: (banners_aggregated_fields | null)
    sumDistinct: (banners_aggregated_fields | null)
    __typename: 'banners_aggregated'
}

export interface banners_aggregated_count {
    banner_image: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    description_ar: (Scalars['Int'] | null)
    description_en: (Scalars['Int'] | null)
    display_order: (Scalars['Int'] | null)
    end_date: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    is_active: (Scalars['Int'] | null)
    link_url: (Scalars['Int'] | null)
    position: (Scalars['Int'] | null)
    size: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    target_blank: (Scalars['Int'] | null)
    title_ar: (Scalars['Int'] | null)
    title_en: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    __typename: 'banners_aggregated_count'
}

export interface banners_aggregated_fields {
    display_order: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    __typename: 'banners_aggregated_fields'
}

export interface banners_mutated {
    data: (banners | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'banners_mutated'
}

export interface categories {
    course_count: (Scalars['Int'] | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    icon: (directus_files | null)
    id: Scalars['ID']
    name_ar: (Scalars['String'] | null)
    name_en: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['String'] | null)
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'categories'
}

export interface categories_aggregated {
    avg: (categories_aggregated_fields | null)
    avgDistinct: (categories_aggregated_fields | null)
    count: (categories_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (categories_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (categories_aggregated_fields | null)
    min: (categories_aggregated_fields | null)
    sum: (categories_aggregated_fields | null)
    sumDistinct: (categories_aggregated_fields | null)
    __typename: 'categories_aggregated'
}

export interface categories_aggregated_count {
    course_count: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    icon: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    name_ar: (Scalars['Int'] | null)
    name_en: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    __typename: 'categories_aggregated_count'
}

export interface categories_aggregated_fields {
    course_count: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    __typename: 'categories_aggregated_fields'
}

export interface categories_mutated {
    data: (categories | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'categories_mutated'
}

export interface count_functions {
    count: (Scalars['Int'] | null)
    __typename: 'count_functions'
}

export interface courses {
    category_id: (categories | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    duration: (Scalars['String'] | null)
    id: Scalars['ID']
    instructor_id: (instructors | null)
    is_free: (Scalars['Boolean'] | null)
    level: (Scalars['String'] | null)
    price: (Scalars['Float'] | null)
    rating: (Scalars['Float'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['String'] | null)
    thumbnail_image: (directus_files | null)
    title_ar: Scalars['String']
    title_en: Scalars['String']
    total_students: (Scalars['Int'] | null)
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'courses'
}

export interface courses_aggregated {
    avg: (courses_aggregated_fields | null)
    avgDistinct: (courses_aggregated_fields | null)
    count: (courses_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (courses_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (courses_aggregated_fields | null)
    min: (courses_aggregated_fields | null)
    sum: (courses_aggregated_fields | null)
    sumDistinct: (courses_aggregated_fields | null)
    __typename: 'courses_aggregated'
}

export interface courses_aggregated_count {
    category_id: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    description_ar: (Scalars['Int'] | null)
    description_en: (Scalars['Int'] | null)
    duration: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    instructor_id: (Scalars['Int'] | null)
    is_free: (Scalars['Int'] | null)
    level: (Scalars['Int'] | null)
    price: (Scalars['Int'] | null)
    rating: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    thumbnail_image: (Scalars['Int'] | null)
    title_ar: (Scalars['Int'] | null)
    title_en: (Scalars['Int'] | null)
    total_students: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    __typename: 'courses_aggregated_count'
}

export interface courses_aggregated_fields {
    category_id: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    instructor_id: (Scalars['Float'] | null)
    price: (Scalars['Float'] | null)
    rating: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    total_students: (Scalars['Float'] | null)
    __typename: 'courses_aggregated_fields'
}

export interface courses_bundles {
    bundle_courses: ((courses_bundles_courses | null)[] | null)
    bundle_courses_func: (count_functions | null)
    bundle_name: (Scalars['String'] | null)
    bundle_users: ((courses_bundles_directus_users | null)[] | null)
    bundle_users_func: (count_functions | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    end_date: (Scalars['Date'] | null)
    end_date_func: (datetime_functions | null)
    id: Scalars['ID']
    organization_id: (organizations | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    start_date_func: (datetime_functions | null)
    status: (Scalars['String'] | null)
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'courses_bundles'
}

export interface courses_bundles_aggregated {
    avg: (courses_bundles_aggregated_fields | null)
    avgDistinct: (courses_bundles_aggregated_fields | null)
    count: (courses_bundles_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (courses_bundles_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (courses_bundles_aggregated_fields | null)
    min: (courses_bundles_aggregated_fields | null)
    sum: (courses_bundles_aggregated_fields | null)
    sumDistinct: (courses_bundles_aggregated_fields | null)
    __typename: 'courses_bundles_aggregated'
}

export interface courses_bundles_aggregated_count {
    bundle_courses: (Scalars['Int'] | null)
    bundle_name: (Scalars['Int'] | null)
    bundle_users: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    end_date: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    organization_id: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    __typename: 'courses_bundles_aggregated_count'
}

export interface courses_bundles_aggregated_fields {
    id: (Scalars['Float'] | null)
    organization_id: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    __typename: 'courses_bundles_aggregated_fields'
}

export interface courses_bundles_courses {
    courses_bundles_id: (courses_bundles | null)
    courses_id: (courses | null)
    id: Scalars['ID']
    __typename: 'courses_bundles_courses'
}

export interface courses_bundles_courses_aggregated {
    avg: (courses_bundles_courses_aggregated_fields | null)
    avgDistinct: (courses_bundles_courses_aggregated_fields | null)
    count: (courses_bundles_courses_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (courses_bundles_courses_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (courses_bundles_courses_aggregated_fields | null)
    min: (courses_bundles_courses_aggregated_fields | null)
    sum: (courses_bundles_courses_aggregated_fields | null)
    sumDistinct: (courses_bundles_courses_aggregated_fields | null)
    __typename: 'courses_bundles_courses_aggregated'
}

export interface courses_bundles_courses_aggregated_count {
    courses_bundles_id: (Scalars['Int'] | null)
    courses_id: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    __typename: 'courses_bundles_courses_aggregated_count'
}

export interface courses_bundles_courses_aggregated_fields {
    courses_bundles_id: (Scalars['Float'] | null)
    courses_id: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    __typename: 'courses_bundles_courses_aggregated_fields'
}

export interface courses_bundles_courses_mutated {
    data: (courses_bundles_courses | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'courses_bundles_courses_mutated'
}

export interface courses_bundles_directus_users {
    courses_bundles_id: (courses_bundles | null)
    directus_users_id: (directus_users | null)
    id: Scalars['ID']
    __typename: 'courses_bundles_directus_users'
}

export interface courses_bundles_directus_users_aggregated {
    avg: (courses_bundles_directus_users_aggregated_fields | null)
    avgDistinct: (courses_bundles_directus_users_aggregated_fields | null)
    count: (courses_bundles_directus_users_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (courses_bundles_directus_users_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (courses_bundles_directus_users_aggregated_fields | null)
    min: (courses_bundles_directus_users_aggregated_fields | null)
    sum: (courses_bundles_directus_users_aggregated_fields | null)
    sumDistinct: (courses_bundles_directus_users_aggregated_fields | null)
    __typename: 'courses_bundles_directus_users_aggregated'
}

export interface courses_bundles_directus_users_aggregated_count {
    courses_bundles_id: (Scalars['Int'] | null)
    directus_users_id: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    __typename: 'courses_bundles_directus_users_aggregated_count'
}

export interface courses_bundles_directus_users_aggregated_fields {
    courses_bundles_id: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    __typename: 'courses_bundles_directus_users_aggregated_fields'
}

export interface courses_bundles_directus_users_mutated {
    data: (courses_bundles_directus_users | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'courses_bundles_directus_users_mutated'
}

export interface courses_bundles_mutated {
    data: (courses_bundles | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'courses_bundles_mutated'
}

export interface courses_mutated {
    data: (courses | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'courses_mutated'
}

export interface datetime_functions {
    day: (Scalars['Int'] | null)
    hour: (Scalars['Int'] | null)
    minute: (Scalars['Int'] | null)
    month: (Scalars['Int'] | null)
    second: (Scalars['Int'] | null)
    week: (Scalars['Int'] | null)
    weekday: (Scalars['Int'] | null)
    year: (Scalars['Int'] | null)
    __typename: 'datetime_functions'
}

export interface delete_many {
    ids: (Scalars['ID'] | null)[]
    __typename: 'delete_many'
}

export interface delete_one {
    id: Scalars['ID']
    __typename: 'delete_one'
}

export interface directus_access {
    id: Scalars['ID']
    policy: (directus_policies | null)
    role: (directus_roles | null)
    sort: (Scalars['Int'] | null)
    user: (directus_users | null)
    __typename: 'directus_access'
}

export interface directus_access_mutated {
    data: (directus_access | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_access_mutated'
}

export interface directus_activity {
    action: Scalars['String']
    collection: Scalars['String']
    id: Scalars['ID']
    ip: (Scalars['String'] | null)
    item: Scalars['String']
    origin: (Scalars['String'] | null)
    revisions: ((directus_revisions | null)[] | null)
    revisions_func: (count_functions | null)
    timestamp: (Scalars['Date'] | null)
    timestamp_func: (datetime_functions | null)
    user: (directus_users | null)
    user_agent: (Scalars['String'] | null)
    __typename: 'directus_activity'
}

export interface directus_activity_mutated {
    data: (directus_activity | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_activity_mutated'
}

export interface directus_comments {
    collection: Scalars['String']
    comment: Scalars['String']
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    id: Scalars['ID']
    item: Scalars['String']
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'directus_comments'
}

export interface directus_comments_mutated {
    data: (directus_comments | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_comments_mutated'
}

export interface directus_dashboards {
    color: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    name: Scalars['String']
    note: (Scalars['String'] | null)
    panels: ((directus_panels | null)[] | null)
    panels_func: (count_functions | null)
    user_created: (directus_users | null)
    __typename: 'directus_dashboards'
}

export interface directus_dashboards_mutated {
    data: (directus_dashboards | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_dashboards_mutated'
}

export interface directus_files {
    charset: (Scalars['String'] | null)
    created_on: (Scalars['Date'] | null)
    created_on_func: (datetime_functions | null)
    description: (Scalars['String'] | null)
    duration: (Scalars['Int'] | null)
    embed: (Scalars['String'] | null)
    filename_disk: (Scalars['String'] | null)
    filename_download: Scalars['String']
    filesize: (Scalars['GraphQLBigInt'] | null)
    focal_point_x: (Scalars['Int'] | null)
    focal_point_y: (Scalars['Int'] | null)
    folder: (directus_folders | null)
    height: (Scalars['Int'] | null)
    id: Scalars['ID']
    location: (Scalars['String'] | null)
    metadata: (Scalars['JSON'] | null)
    metadata_func: (count_functions | null)
    modified_by: (directus_users | null)
    modified_on: (Scalars['Date'] | null)
    modified_on_func: (datetime_functions | null)
    storage: Scalars['String']
    tags: (Scalars['JSON'] | null)
    tags_func: (count_functions | null)
    title: (Scalars['String'] | null)
    tus_data: (Scalars['JSON'] | null)
    tus_data_func: (count_functions | null)
    tus_id: (Scalars['String'] | null)
    type: (Scalars['String'] | null)
    uploaded_by: (directus_users | null)
    uploaded_on: (Scalars['Date'] | null)
    uploaded_on_func: (datetime_functions | null)
    width: (Scalars['Int'] | null)
    __typename: 'directus_files'
}

export interface directus_files_mutated {
    data: (directus_files | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_files_mutated'
}

export interface directus_flows {
    accountability: (Scalars['String'] | null)
    color: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    description: (Scalars['String'] | null)
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    name: Scalars['String']
    operation: (directus_operations | null)
    operations: ((directus_operations | null)[] | null)
    operations_func: (count_functions | null)
    options: (Scalars['JSON'] | null)
    options_func: (count_functions | null)
    status: (Scalars['String'] | null)
    trigger: (Scalars['String'] | null)
    user_created: (directus_users | null)
    __typename: 'directus_flows'
}

export interface directus_flows_mutated {
    data: (directus_flows | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_flows_mutated'
}

export interface directus_folders {
    id: Scalars['ID']
    name: Scalars['String']
    parent: (directus_folders | null)
    __typename: 'directus_folders'
}

export interface directus_folders_mutated {
    data: (directus_folders | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_folders_mutated'
}

export interface directus_notifications {
    collection: (Scalars['String'] | null)
    id: Scalars['ID']
    item: (Scalars['String'] | null)
    message: (Scalars['String'] | null)
    recipient: (directus_users | null)
    sender: (directus_users | null)
    status: (Scalars['String'] | null)
    subject: Scalars['String']
    timestamp: (Scalars['Date'] | null)
    timestamp_func: (datetime_functions | null)
    __typename: 'directus_notifications'
}

export interface directus_notifications_mutated {
    data: (directus_notifications | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_notifications_mutated'
}

export interface directus_operations {
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    flow: (directus_flows | null)
    id: Scalars['ID']
    key: Scalars['String']
    name: (Scalars['String'] | null)
    options: (Scalars['JSON'] | null)
    options_func: (count_functions | null)
    position_x: Scalars['Int']
    position_y: Scalars['Int']
    reject: (directus_operations | null)
    resolve: (directus_operations | null)
    type: Scalars['String']
    user_created: (directus_users | null)
    __typename: 'directus_operations'
}

export interface directus_operations_mutated {
    data: (directus_operations | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_operations_mutated'
}

export interface directus_panels {
    color: (Scalars['String'] | null)
    dashboard: (directus_dashboards | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    height: Scalars['Int']
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    name: (Scalars['String'] | null)
    note: (Scalars['String'] | null)
    options: (Scalars['JSON'] | null)
    options_func: (count_functions | null)
    position_x: Scalars['Int']
    position_y: Scalars['Int']
    show_header: Scalars['Boolean']
    type: Scalars['String']
    user_created: (directus_users | null)
    width: Scalars['Int']
    __typename: 'directus_panels'
}

export interface directus_panels_mutated {
    data: (directus_panels | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_panels_mutated'
}

export interface directus_permissions {
    action: Scalars['String']
    collection: Scalars['String']
    fields: ((Scalars['String'] | null)[] | null)
    id: (Scalars['ID'] | null)
    permissions: (Scalars['JSON'] | null)
    permissions_func: (count_functions | null)
    policy: (directus_policies | null)
    presets: (Scalars['JSON'] | null)
    presets_func: (count_functions | null)
    validation: (Scalars['JSON'] | null)
    validation_func: (count_functions | null)
    __typename: 'directus_permissions'
}

export interface directus_permissions_mutated {
    data: (directus_permissions | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_permissions_mutated'
}

export interface directus_policies {
    admin_access: Scalars['Boolean']
    app_access: Scalars['Boolean']
    description: (Scalars['String'] | null)
    /** $t:field_options.directus_policies.enforce_tfa */
    enforce_tfa: Scalars['Boolean']
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    ip_access: ((Scalars['String'] | null)[] | null)
    name: Scalars['String']
    permissions: ((directus_permissions | null)[] | null)
    permissions_func: (count_functions | null)
    roles: ((directus_access | null)[] | null)
    roles_func: (count_functions | null)
    users: ((directus_access | null)[] | null)
    users_func: (count_functions | null)
    __typename: 'directus_policies'
}

export interface directus_policies_mutated {
    data: (directus_policies | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_policies_mutated'
}

export interface directus_presets {
    bookmark: (Scalars['String'] | null)
    collection: (Scalars['String'] | null)
    color: (Scalars['String'] | null)
    filter: (Scalars['JSON'] | null)
    filter_func: (count_functions | null)
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    layout: (Scalars['String'] | null)
    layout_options: (Scalars['JSON'] | null)
    layout_options_func: (count_functions | null)
    layout_query: (Scalars['JSON'] | null)
    layout_query_func: (count_functions | null)
    refresh_interval: (Scalars['Int'] | null)
    role: (directus_roles | null)
    search: (Scalars['String'] | null)
    user: (directus_users | null)
    __typename: 'directus_presets'
}

export interface directus_presets_mutated {
    data: (directus_presets | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_presets_mutated'
}

export interface directus_revisions {
    activity: (directus_activity | null)
    collection: Scalars['String']
    data: (Scalars['JSON'] | null)
    data_func: (count_functions | null)
    delta: (Scalars['JSON'] | null)
    delta_func: (count_functions | null)
    id: Scalars['ID']
    item: Scalars['String']
    parent: (directus_revisions | null)
    version: (directus_versions | null)
    __typename: 'directus_revisions'
}

export interface directus_revisions_mutated {
    data: (directus_revisions | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_revisions_mutated'
}

export interface directus_roles {
    children: ((directus_roles | null)[] | null)
    children_func: (count_functions | null)
    description: (Scalars['String'] | null)
    icon: (Scalars['String'] | null)
    id: Scalars['ID']
    name: Scalars['String']
    parent: (directus_roles | null)
    policies: ((directus_access | null)[] | null)
    policies_func: (count_functions | null)
    users: ((directus_users | null)[] | null)
    users_func: (count_functions | null)
    __typename: 'directus_roles'
}

export interface directus_roles_mutated {
    data: (directus_roles | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_roles_mutated'
}

export interface directus_settings {
    auth_login_attempts: (Scalars['Int'] | null)
    auth_password_policy: (Scalars['String'] | null)
    basemaps: (Scalars['JSON'] | null)
    basemaps_func: (count_functions | null)
    custom_aspect_ratios: (Scalars['JSON'] | null)
    custom_aspect_ratios_func: (count_functions | null)
    custom_css: (Scalars['String'] | null)
    default_appearance: (Scalars['String'] | null)
    default_language: (Scalars['String'] | null)
    default_theme_dark: (Scalars['String'] | null)
    default_theme_light: (Scalars['String'] | null)
    id: Scalars['ID']
    mapbox_key: (Scalars['String'] | null)
    module_bar: (Scalars['JSON'] | null)
    module_bar_func: (count_functions | null)
    /** $t:field_options.directus_settings.project_color_note */
    project_color: (Scalars['String'] | null)
    project_descriptor: (Scalars['String'] | null)
    project_logo: (directus_files | null)
    project_name: (Scalars['String'] | null)
    project_url: (Scalars['String'] | null)
    public_background: (directus_files | null)
    public_favicon: (directus_files | null)
    public_foreground: (directus_files | null)
    public_note: (Scalars['String'] | null)
    /** $t:fields.directus_settings.public_registration_note */
    public_registration: Scalars['Boolean']
    /** $t:fields.directus_settings.public_registration_email_filter_note */
    public_registration_email_filter: (Scalars['JSON'] | null)
    public_registration_email_filter_func: (count_functions | null)
    public_registration_role: (directus_roles | null)
    /** $t:fields.directus_settings.public_registration_verify_email_note */
    public_registration_verify_email: (Scalars['Boolean'] | null)
    report_bug_url: (Scalars['String'] | null)
    report_error_url: (Scalars['String'] | null)
    report_feature_url: (Scalars['String'] | null)
    storage_asset_presets: (Scalars['JSON'] | null)
    storage_asset_presets_func: (count_functions | null)
    storage_asset_transform: (Scalars['String'] | null)
    storage_default_folder: (directus_folders | null)
    theme_dark_overrides: (Scalars['JSON'] | null)
    theme_dark_overrides_func: (count_functions | null)
    theme_light_overrides: (Scalars['JSON'] | null)
    theme_light_overrides_func: (count_functions | null)
    visual_editor_urls: (Scalars['JSON'] | null)
    visual_editor_urls_func: (count_functions | null)
    __typename: 'directus_settings'
}

export interface directus_settings_mutated {
    data: (directus_settings | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_settings_mutated'
}

export interface directus_shares {
    collection: Scalars['String']
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    /** $t:shared_leave_blank_for_unlimited */
    date_end: (Scalars['Date'] | null)
    date_end_func: (datetime_functions | null)
    /** $t:shared_leave_blank_for_unlimited */
    date_start: (Scalars['Date'] | null)
    date_start_func: (datetime_functions | null)
    id: Scalars['ID']
    item: Scalars['String']
    /** $t:shared_leave_blank_for_unlimited */
    max_uses: (Scalars['Int'] | null)
    name: (Scalars['String'] | null)
    /** $t:shared_leave_blank_for_passwordless_access */
    password: (Scalars['Hash'] | null)
    role: (directus_roles | null)
    times_used: (Scalars['Int'] | null)
    user_created: (directus_users | null)
    __typename: 'directus_shares'
}

export interface directus_shares_mutated {
    data: (directus_shares | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_shares_mutated'
}

export interface directus_translations {
    id: Scalars['ID']
    key: Scalars['String']
    language: Scalars['String']
    value: Scalars['String']
    __typename: 'directus_translations'
}

export interface directus_translations_mutated {
    data: (directus_translations | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_translations_mutated'
}

export interface directus_users {
    appearance: (Scalars['String'] | null)
    auth_data: (Scalars['JSON'] | null)
    auth_data_func: (count_functions | null)
    avatar: (directus_files | null)
    description: (Scalars['String'] | null)
    email: (Scalars['String'] | null)
    email_notifications: (Scalars['Boolean'] | null)
    external_identifier: (Scalars['String'] | null)
    first_name: (Scalars['String'] | null)
    id: Scalars['ID']
    language: (Scalars['String'] | null)
    last_access: (Scalars['Date'] | null)
    last_access_func: (datetime_functions | null)
    last_name: (Scalars['String'] | null)
    last_page: (Scalars['String'] | null)
    location: (Scalars['String'] | null)
    password: (Scalars['Hash'] | null)
    policies: ((directus_access | null)[] | null)
    policies_func: (count_functions | null)
    provider: (Scalars['String'] | null)
    role: (directus_roles | null)
    status: (Scalars['String'] | null)
    tags: (Scalars['JSON'] | null)
    tags_func: (count_functions | null)
    tfa_secret: (Scalars['Hash'] | null)
    theme_dark: (Scalars['String'] | null)
    theme_dark_overrides: (Scalars['JSON'] | null)
    theme_dark_overrides_func: (count_functions | null)
    theme_light: (Scalars['String'] | null)
    theme_light_overrides: (Scalars['JSON'] | null)
    theme_light_overrides_func: (count_functions | null)
    title: (Scalars['String'] | null)
    token: (Scalars['Hash'] | null)
    __typename: 'directus_users'
}

export interface directus_users_mutated {
    data: (directus_users | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_users_mutated'
}

export interface directus_versions {
    collection: Scalars['String']
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    delta: (Scalars['JSON'] | null)
    delta_func: (count_functions | null)
    hash: (Scalars['String'] | null)
    id: Scalars['ID']
    item: Scalars['String']
    key: Scalars['String']
    name: (Scalars['String'] | null)
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'directus_versions'
}

export interface directus_versions_mutated {
    data: (directus_versions | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_versions_mutated'
}

export interface directus_webhooks {
    actions: (Scalars['String'] | null)[]
    collections: (Scalars['String'] | null)[]
    data: (Scalars['Boolean'] | null)
    headers: (Scalars['JSON'] | null)
    headers_func: (count_functions | null)
    id: Scalars['ID']
    method: (Scalars['String'] | null)
    migrated_flow: (directus_flows | null)
    name: Scalars['String']
    status: (Scalars['String'] | null)
    url: Scalars['String']
    was_active_before_deprecation: Scalars['Boolean']
    __typename: 'directus_webhooks'
}

export interface directus_webhooks_mutated {
    data: (directus_webhooks | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'directus_webhooks_mutated'
}

export interface home_page {
    about_description_ar: (Scalars['String'] | null)
    about_description_en: (Scalars['String'] | null)
    about_image_one: (directus_files | null)
    about_image_two: (directus_files | null)
    about_title_ar: (Scalars['String'] | null)
    about_title_en: (Scalars['String'] | null)
    categories_title_ar: (Scalars['String'] | null)
    categories_title_en: (Scalars['String'] | null)
    hero_image: (directus_files | null)
    hero_subtitle_ar: (Scalars['String'] | null)
    hero_subtitle_en: (Scalars['String'] | null)
    hero_title_ar: (Scalars['String'] | null)
    hero_title_en: (Scalars['String'] | null)
    home_categories: ((home_page_categories | null)[] | null)
    id: Scalars['ID']
    __typename: 'home_page'
}

export interface home_page_categories {
    categories_id: (categories | null)
    home_page_id: (home_page | null)
    id: Scalars['ID']
    __typename: 'home_page_categories'
}

export interface home_page_categories_aggregated {
    avg: (home_page_categories_aggregated_fields | null)
    avgDistinct: (home_page_categories_aggregated_fields | null)
    count: (home_page_categories_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (home_page_categories_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (home_page_categories_aggregated_fields | null)
    min: (home_page_categories_aggregated_fields | null)
    sum: (home_page_categories_aggregated_fields | null)
    sumDistinct: (home_page_categories_aggregated_fields | null)
    __typename: 'home_page_categories_aggregated'
}

export interface home_page_categories_aggregated_count {
    categories_id: (Scalars['Int'] | null)
    home_page_id: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    __typename: 'home_page_categories_aggregated_count'
}

export interface home_page_categories_aggregated_fields {
    categories_id: (Scalars['Float'] | null)
    home_page_id: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    __typename: 'home_page_categories_aggregated_fields'
}

export interface home_page_categories_mutated {
    data: (home_page_categories | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'home_page_categories_mutated'
}

export interface home_page_mutated {
    data: (home_page | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'home_page_mutated'
}

export interface instructors {
    bio_ar: (Scalars['String'] | null)
    bio_en: (Scalars['String'] | null)
    created_at: (Scalars['Date'] | null)
    created_at_func: (datetime_functions | null)
    email: Scalars['String']
    id: Scalars['ID']
    is_active: (Scalars['Boolean'] | null)
    name_ar: Scalars['String']
    name_en: Scalars['String']
    phone: (Scalars['String'] | null)
    profile_img: (directus_files | null)
    rating: (Scalars['Float'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    total_courses: (Scalars['Int'] | null)
    total_students: (Scalars['Int'] | null)
    updated_at: (Scalars['Date'] | null)
    updated_at_func: (datetime_functions | null)
    __typename: 'instructors'
}

export interface instructors_aggregated {
    avg: (instructors_aggregated_fields | null)
    avgDistinct: (instructors_aggregated_fields | null)
    count: (instructors_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (instructors_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (instructors_aggregated_fields | null)
    min: (instructors_aggregated_fields | null)
    sum: (instructors_aggregated_fields | null)
    sumDistinct: (instructors_aggregated_fields | null)
    __typename: 'instructors_aggregated'
}

export interface instructors_aggregated_count {
    bio_ar: (Scalars['Int'] | null)
    bio_en: (Scalars['Int'] | null)
    created_at: (Scalars['Int'] | null)
    email: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    is_active: (Scalars['Int'] | null)
    name_ar: (Scalars['Int'] | null)
    name_en: (Scalars['Int'] | null)
    phone: (Scalars['Int'] | null)
    profile_img: (Scalars['Int'] | null)
    rating: (Scalars['Int'] | null)
    title_ar: (Scalars['Int'] | null)
    title_en: (Scalars['Int'] | null)
    total_courses: (Scalars['Int'] | null)
    total_students: (Scalars['Int'] | null)
    updated_at: (Scalars['Int'] | null)
    __typename: 'instructors_aggregated_count'
}

export interface instructors_aggregated_fields {
    id: (Scalars['Float'] | null)
    rating: (Scalars['Float'] | null)
    total_courses: (Scalars['Float'] | null)
    total_students: (Scalars['Float'] | null)
    __typename: 'instructors_aggregated_fields'
}

export interface instructors_mutated {
    data: (instructors | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'instructors_mutated'
}

export interface metrics {
    id: Scalars['ID']
    metrics: (Scalars['JSON'] | null)
    metrics_func: (count_functions | null)
    __typename: 'metrics'
}

export interface metrics_mutated {
    data: (metrics | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'metrics_mutated'
}

export interface organizations {
    arabic_days_count: (Scalars['Int'] | null)
    contact_email: (Scalars['String'] | null)
    contact_phone: (Scalars['String'] | null)
    currency: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    end_date: (Scalars['Date'] | null)
    end_date_func: (datetime_functions | null)
    id: Scalars['ID']
    is_active: (Scalars['Boolean'] | null)
    logo: (directus_files | null)
    name_ar: Scalars['String']
    name_en: Scalars['String']
    price: (Scalars['Float'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    start_date_func: (datetime_functions | null)
    status: (Scalars['String'] | null)
    student_count: (Scalars['Int'] | null)
    subscription_type: (Scalars['String'] | null)
    supported_countries: (Scalars['JSON'] | null)
    supported_countries_func: (count_functions | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    verified_status: (Scalars['String'] | null)
    virtual_subscription: Scalars['Boolean']
    __typename: 'organizations'
}

export interface organizations_aggregated {
    avg: (organizations_aggregated_fields | null)
    avgDistinct: (organizations_aggregated_fields | null)
    count: (organizations_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (organizations_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (organizations_aggregated_fields | null)
    min: (organizations_aggregated_fields | null)
    sum: (organizations_aggregated_fields | null)
    sumDistinct: (organizations_aggregated_fields | null)
    __typename: 'organizations_aggregated'
}

export interface organizations_aggregated_count {
    arabic_days_count: (Scalars['Int'] | null)
    contact_email: (Scalars['Int'] | null)
    contact_phone: (Scalars['Int'] | null)
    currency: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    description_ar: (Scalars['Int'] | null)
    description_en: (Scalars['Int'] | null)
    end_date: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    is_active: (Scalars['Int'] | null)
    logo: (Scalars['Int'] | null)
    name_ar: (Scalars['Int'] | null)
    name_en: (Scalars['Int'] | null)
    price: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    student_count: (Scalars['Int'] | null)
    subscription_type: (Scalars['Int'] | null)
    supported_countries: (Scalars['Int'] | null)
    title_ar: (Scalars['Int'] | null)
    title_en: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    verified_status: (Scalars['Int'] | null)
    virtual_subscription: (Scalars['Int'] | null)
    __typename: 'organizations_aggregated_count'
}

export interface organizations_aggregated_fields {
    arabic_days_count: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    price: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    student_count: (Scalars['Float'] | null)
    __typename: 'organizations_aggregated_fields'
}

export interface organizations_mutated {
    data: (organizations | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'organizations_mutated'
}

export interface subscription_packages {
    currency: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_created_func: (datetime_functions | null)
    date_updated: (Scalars['Date'] | null)
    date_updated_func: (datetime_functions | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    display_order: (Scalars['Int'] | null)
    duration: Scalars['Int']
    end_date: (Scalars['Date'] | null)
    end_date_func: (datetime_functions | null)
    features: (Scalars['JSON'] | null)
    features_func: (count_functions | null)
    icon: (directus_files | null)
    id: Scalars['ID']
    is_active: (Scalars['Boolean'] | null)
    is_popular: Scalars['Boolean']
    is_virtual: Scalars['Boolean']
    max_courses: (Scalars['Int'] | null)
    max_storage: (Scalars['GraphQLBigInt'] | null)
    max_users: (Scalars['Int'] | null)
    package_type: (Scalars['String'] | null)
    price: Scalars['Float']
    share_popular: Scalars['Boolean']
    short_description_ar: (Scalars['String'] | null)
    short_description_en: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    start_date_func: (datetime_functions | null)
    status: (Scalars['String'] | null)
    supported_countries: (Scalars['JSON'] | null)
    supported_countries_func: (count_functions | null)
    thumbnail_image: (directus_files | null)
    title_ar: Scalars['String']
    title_en: Scalars['String']
    trial_days: Scalars['Int']
    user_created: (directus_users | null)
    user_updated: (directus_users | null)
    __typename: 'subscription_packages'
}

export interface subscription_packages_aggregated {
    avg: (subscription_packages_aggregated_fields | null)
    avgDistinct: (subscription_packages_aggregated_fields | null)
    count: (subscription_packages_aggregated_count | null)
    countAll: (Scalars['Int'] | null)
    countDistinct: (subscription_packages_aggregated_count | null)
    group: (Scalars['JSON'] | null)
    max: (subscription_packages_aggregated_fields | null)
    min: (subscription_packages_aggregated_fields | null)
    sum: (subscription_packages_aggregated_fields | null)
    sumDistinct: (subscription_packages_aggregated_fields | null)
    __typename: 'subscription_packages_aggregated'
}

export interface subscription_packages_aggregated_count {
    currency: (Scalars['Int'] | null)
    date_created: (Scalars['Int'] | null)
    date_updated: (Scalars['Int'] | null)
    description_ar: (Scalars['Int'] | null)
    description_en: (Scalars['Int'] | null)
    display_order: (Scalars['Int'] | null)
    duration: (Scalars['Int'] | null)
    end_date: (Scalars['Int'] | null)
    features: (Scalars['Int'] | null)
    icon: (Scalars['Int'] | null)
    id: (Scalars['Int'] | null)
    is_active: (Scalars['Int'] | null)
    is_popular: (Scalars['Int'] | null)
    is_virtual: (Scalars['Int'] | null)
    max_courses: (Scalars['Int'] | null)
    max_storage: (Scalars['Int'] | null)
    max_users: (Scalars['Int'] | null)
    package_type: (Scalars['Int'] | null)
    price: (Scalars['Int'] | null)
    share_popular: (Scalars['Int'] | null)
    short_description_ar: (Scalars['Int'] | null)
    short_description_en: (Scalars['Int'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Int'] | null)
    status: (Scalars['Int'] | null)
    supported_countries: (Scalars['Int'] | null)
    thumbnail_image: (Scalars['Int'] | null)
    title_ar: (Scalars['Int'] | null)
    title_en: (Scalars['Int'] | null)
    trial_days: (Scalars['Int'] | null)
    user_created: (Scalars['Int'] | null)
    user_updated: (Scalars['Int'] | null)
    __typename: 'subscription_packages_aggregated_count'
}

export interface subscription_packages_aggregated_fields {
    display_order: (Scalars['Float'] | null)
    duration: (Scalars['Float'] | null)
    id: (Scalars['Float'] | null)
    max_courses: (Scalars['Float'] | null)
    max_storage: (Scalars['Float'] | null)
    max_users: (Scalars['Float'] | null)
    price: (Scalars['Float'] | null)
    sort: (Scalars['Float'] | null)
    trial_days: (Scalars['Float'] | null)
    __typename: 'subscription_packages_aggregated_fields'
}

export interface subscription_packages_mutated {
    data: (subscription_packages | null)
    event: (EventEnum | null)
    key: Scalars['ID']
    __typename: 'subscription_packages_mutated'
}

export interface version_banners {
    banner_image: (Scalars['JSON'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    display_order: (Scalars['Int'] | null)
    end_date: (Scalars['Date'] | null)
    id: (Scalars['ID'] | null)
    is_active: (Scalars['Boolean'] | null)
    link_url: (Scalars['String'] | null)
    position: (Scalars['String'] | null)
    size: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    status: (Scalars['String'] | null)
    target_blank: (Scalars['Boolean'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    __typename: 'version_banners'
}

export interface version_categories {
    course_count: (Scalars['Int'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    icon: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    name_ar: (Scalars['String'] | null)
    name_en: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['String'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    __typename: 'version_categories'
}

export interface version_courses {
    category_id: (Scalars['JSON'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    duration: (Scalars['String'] | null)
    id: (Scalars['ID'] | null)
    instructor_id: (Scalars['JSON'] | null)
    is_free: (Scalars['Boolean'] | null)
    level: (Scalars['String'] | null)
    price: (Scalars['Float'] | null)
    rating: (Scalars['Float'] | null)
    sort: (Scalars['Int'] | null)
    status: (Scalars['String'] | null)
    thumbnail_image: (Scalars['JSON'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    total_students: (Scalars['Int'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    __typename: 'version_courses'
}

export interface version_courses_bundles {
    bundle_courses: (Scalars['JSON'] | null)
    bundle_name: (Scalars['String'] | null)
    bundle_users: (Scalars['JSON'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    end_date: (Scalars['Date'] | null)
    id: (Scalars['ID'] | null)
    organization_id: (Scalars['JSON'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    status: (Scalars['String'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    __typename: 'version_courses_bundles'
}

export interface version_courses_bundles_courses {
    courses_bundles_id: (Scalars['JSON'] | null)
    courses_id: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    __typename: 'version_courses_bundles_courses'
}

export interface version_courses_bundles_directus_users {
    courses_bundles_id: (Scalars['JSON'] | null)
    directus_users_id: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    __typename: 'version_courses_bundles_directus_users'
}

export interface version_home_page {
    about_description_ar: (Scalars['String'] | null)
    about_description_en: (Scalars['String'] | null)
    about_image_one: (Scalars['JSON'] | null)
    about_image_two: (Scalars['JSON'] | null)
    about_title_ar: (Scalars['String'] | null)
    about_title_en: (Scalars['String'] | null)
    categories_title_ar: (Scalars['String'] | null)
    categories_title_en: (Scalars['String'] | null)
    hero_image: (Scalars['JSON'] | null)
    hero_subtitle_ar: (Scalars['String'] | null)
    hero_subtitle_en: (Scalars['String'] | null)
    hero_title_ar: (Scalars['String'] | null)
    hero_title_en: (Scalars['String'] | null)
    home_categories: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    __typename: 'version_home_page'
}

export interface version_home_page_categories {
    categories_id: (Scalars['JSON'] | null)
    home_page_id: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    __typename: 'version_home_page_categories'
}

export interface version_instructors {
    bio_ar: (Scalars['String'] | null)
    bio_en: (Scalars['String'] | null)
    created_at: (Scalars['Date'] | null)
    email: (Scalars['String'] | null)
    id: (Scalars['ID'] | null)
    is_active: (Scalars['Boolean'] | null)
    name_ar: (Scalars['String'] | null)
    name_en: (Scalars['String'] | null)
    phone: (Scalars['String'] | null)
    profile_img: (Scalars['JSON'] | null)
    rating: (Scalars['Float'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    total_courses: (Scalars['Int'] | null)
    total_students: (Scalars['Int'] | null)
    updated_at: (Scalars['Date'] | null)
    __typename: 'version_instructors'
}

export interface version_metrics {
    id: (Scalars['ID'] | null)
    metrics: (Scalars['JSON'] | null)
    __typename: 'version_metrics'
}

export interface version_organizations {
    arabic_days_count: (Scalars['Int'] | null)
    contact_email: (Scalars['String'] | null)
    contact_phone: (Scalars['String'] | null)
    currency: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    end_date: (Scalars['Date'] | null)
    id: (Scalars['ID'] | null)
    is_active: (Scalars['Boolean'] | null)
    logo: (Scalars['JSON'] | null)
    name_ar: (Scalars['String'] | null)
    name_en: (Scalars['String'] | null)
    price: (Scalars['Float'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    status: (Scalars['String'] | null)
    student_count: (Scalars['Int'] | null)
    subscription_type: (Scalars['String'] | null)
    supported_countries: (Scalars['JSON'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    verified_status: (Scalars['String'] | null)
    virtual_subscription: (Scalars['Boolean'] | null)
    __typename: 'version_organizations'
}

export interface version_subscription_packages {
    currency: (Scalars['String'] | null)
    date_created: (Scalars['Date'] | null)
    date_updated: (Scalars['Date'] | null)
    description_ar: (Scalars['String'] | null)
    description_en: (Scalars['String'] | null)
    display_order: (Scalars['Int'] | null)
    duration: (Scalars['Int'] | null)
    end_date: (Scalars['Date'] | null)
    features: (Scalars['JSON'] | null)
    icon: (Scalars['JSON'] | null)
    id: (Scalars['ID'] | null)
    is_active: (Scalars['Boolean'] | null)
    is_popular: (Scalars['Boolean'] | null)
    is_virtual: (Scalars['Boolean'] | null)
    max_courses: (Scalars['Int'] | null)
    max_storage: (Scalars['GraphQLBigInt'] | null)
    max_users: (Scalars['Int'] | null)
    package_type: (Scalars['String'] | null)
    price: (Scalars['Float'] | null)
    share_popular: (Scalars['Boolean'] | null)
    short_description_ar: (Scalars['String'] | null)
    short_description_en: (Scalars['String'] | null)
    sort: (Scalars['Int'] | null)
    start_date: (Scalars['Date'] | null)
    status: (Scalars['String'] | null)
    supported_countries: (Scalars['JSON'] | null)
    thumbnail_image: (Scalars['JSON'] | null)
    title_ar: (Scalars['String'] | null)
    title_en: (Scalars['String'] | null)
    trial_days: (Scalars['Int'] | null)
    user_created: (Scalars['JSON'] | null)
    user_updated: (Scalars['JSON'] | null)
    __typename: 'version_subscription_packages'
}

export interface MutationGenqlSelection{
    create_banners_item?: (bannersGenqlSelection & { __args: {data: create_banners_input} })
    create_banners_items?: (bannersGenqlSelection & { __args?: {data?: (create_banners_input[] | null), filter?: (banners_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_categories_item?: (categoriesGenqlSelection & { __args: {data: create_categories_input} })
    create_categories_items?: (categoriesGenqlSelection & { __args?: {data?: (create_categories_input[] | null), filter?: (categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_courses_bundles_courses_item?: (courses_bundles_coursesGenqlSelection & { __args: {data: create_courses_bundles_courses_input} })
    create_courses_bundles_courses_items?: (courses_bundles_coursesGenqlSelection & { __args?: {data?: (create_courses_bundles_courses_input[] | null), filter?: (courses_bundles_courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_courses_bundles_directus_users_item?: (courses_bundles_directus_usersGenqlSelection & { __args: {data: create_courses_bundles_directus_users_input} })
    create_courses_bundles_directus_users_items?: (courses_bundles_directus_usersGenqlSelection & { __args?: {data?: (create_courses_bundles_directus_users_input[] | null), filter?: (courses_bundles_directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_courses_bundles_item?: (courses_bundlesGenqlSelection & { __args: {data: create_courses_bundles_input} })
    create_courses_bundles_items?: (courses_bundlesGenqlSelection & { __args?: {data?: (create_courses_bundles_input[] | null), filter?: (courses_bundles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_courses_item?: (coursesGenqlSelection & { __args: {data: create_courses_input} })
    create_courses_items?: (coursesGenqlSelection & { __args?: {data?: (create_courses_input[] | null), filter?: (courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_home_page_categories_item?: (home_page_categoriesGenqlSelection & { __args: {data: create_home_page_categories_input} })
    create_home_page_categories_items?: (home_page_categoriesGenqlSelection & { __args?: {data?: (create_home_page_categories_input[] | null), filter?: (home_page_categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_instructors_item?: (instructorsGenqlSelection & { __args: {data: create_instructors_input} })
    create_instructors_items?: (instructorsGenqlSelection & { __args?: {data?: (create_instructors_input[] | null), filter?: (instructors_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_organizations_item?: (organizationsGenqlSelection & { __args: {data: create_organizations_input} })
    create_organizations_items?: (organizationsGenqlSelection & { __args?: {data?: (create_organizations_input[] | null), filter?: (organizations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    create_subscription_packages_item?: (subscription_packagesGenqlSelection & { __args: {data: create_subscription_packages_input} })
    create_subscription_packages_items?: (subscription_packagesGenqlSelection & { __args?: {data?: (create_subscription_packages_input[] | null), filter?: (subscription_packages_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    delete_banners_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_banners_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_categories_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_categories_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_courses_bundles_courses_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_courses_bundles_courses_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_courses_bundles_directus_users_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_courses_bundles_directus_users_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_courses_bundles_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_courses_bundles_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_courses_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_courses_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_home_page_categories_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_home_page_categories_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_instructors_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_instructors_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_organizations_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_organizations_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    delete_subscription_packages_item?: (delete_oneGenqlSelection & { __args: {id: Scalars['ID']} })
    delete_subscription_packages_items?: (delete_manyGenqlSelection & { __args: {ids: (Scalars['ID'] | null)[]} })
    update_banners_batch?: (bannersGenqlSelection & { __args?: {data?: (update_banners_input[] | null), filter?: (banners_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_banners_item?: (bannersGenqlSelection & { __args: {data: update_banners_input, id: Scalars['ID']} })
    update_banners_items?: (bannersGenqlSelection & { __args: {data: update_banners_input, filter?: (banners_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_categories_batch?: (categoriesGenqlSelection & { __args?: {data?: (update_categories_input[] | null), filter?: (categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_categories_item?: (categoriesGenqlSelection & { __args: {data: update_categories_input, id: Scalars['ID']} })
    update_categories_items?: (categoriesGenqlSelection & { __args: {data: update_categories_input, filter?: (categories_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_batch?: (coursesGenqlSelection & { __args?: {data?: (update_courses_input[] | null), filter?: (courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_batch?: (courses_bundlesGenqlSelection & { __args?: {data?: (update_courses_bundles_input[] | null), filter?: (courses_bundles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_courses_batch?: (courses_bundles_coursesGenqlSelection & { __args?: {data?: (update_courses_bundles_courses_input[] | null), filter?: (courses_bundles_courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_courses_item?: (courses_bundles_coursesGenqlSelection & { __args: {data: update_courses_bundles_courses_input, id: Scalars['ID']} })
    update_courses_bundles_courses_items?: (courses_bundles_coursesGenqlSelection & { __args: {data: update_courses_bundles_courses_input, filter?: (courses_bundles_courses_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_directus_users_batch?: (courses_bundles_directus_usersGenqlSelection & { __args?: {data?: (update_courses_bundles_directus_users_input[] | null), filter?: (courses_bundles_directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_directus_users_item?: (courses_bundles_directus_usersGenqlSelection & { __args: {data: update_courses_bundles_directus_users_input, id: Scalars['ID']} })
    update_courses_bundles_directus_users_items?: (courses_bundles_directus_usersGenqlSelection & { __args: {data: update_courses_bundles_directus_users_input, filter?: (courses_bundles_directus_users_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_bundles_item?: (courses_bundlesGenqlSelection & { __args: {data: update_courses_bundles_input, id: Scalars['ID']} })
    update_courses_bundles_items?: (courses_bundlesGenqlSelection & { __args: {data: update_courses_bundles_input, filter?: (courses_bundles_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_courses_item?: (coursesGenqlSelection & { __args: {data: update_courses_input, id: Scalars['ID']} })
    update_courses_items?: (coursesGenqlSelection & { __args: {data: update_courses_input, filter?: (courses_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_home_page?: (home_pageGenqlSelection & { __args: {data: update_home_page_input} })
    update_home_page_categories_batch?: (home_page_categoriesGenqlSelection & { __args?: {data?: (update_home_page_categories_input[] | null), filter?: (home_page_categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_home_page_categories_item?: (home_page_categoriesGenqlSelection & { __args: {data: update_home_page_categories_input, id: Scalars['ID']} })
    update_home_page_categories_items?: (home_page_categoriesGenqlSelection & { __args: {data: update_home_page_categories_input, filter?: (home_page_categories_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_instructors_batch?: (instructorsGenqlSelection & { __args?: {data?: (update_instructors_input[] | null), filter?: (instructors_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_instructors_item?: (instructorsGenqlSelection & { __args: {data: update_instructors_input, id: Scalars['ID']} })
    update_instructors_items?: (instructorsGenqlSelection & { __args: {data: update_instructors_input, filter?: (instructors_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_metrics?: (metricsGenqlSelection & { __args: {data: update_metrics_input} })
    update_organizations_batch?: (organizationsGenqlSelection & { __args?: {data?: (update_organizations_input[] | null), filter?: (organizations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_organizations_item?: (organizationsGenqlSelection & { __args: {data: update_organizations_input, id: Scalars['ID']} })
    update_organizations_items?: (organizationsGenqlSelection & { __args: {data: update_organizations_input, filter?: (organizations_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_subscription_packages_batch?: (subscription_packagesGenqlSelection & { __args?: {data?: (update_subscription_packages_input[] | null), filter?: (subscription_packages_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    update_subscription_packages_item?: (subscription_packagesGenqlSelection & { __args: {data: update_subscription_packages_input, id: Scalars['ID']} })
    update_subscription_packages_items?: (subscription_packagesGenqlSelection & { __args: {data: update_subscription_packages_input, filter?: (subscription_packages_filter | null), ids: (Scalars['ID'] | null)[], limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface QueryGenqlSelection{
    banners?: (bannersGenqlSelection & { __args?: {filter?: (banners_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    banners_aggregated?: (banners_aggregatedGenqlSelection & { __args?: {filter?: (banners_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    banners_by_id?: (bannersGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    banners_by_version?: (version_bannersGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    categories?: (categoriesGenqlSelection & { __args?: {filter?: (categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    categories_aggregated?: (categories_aggregatedGenqlSelection & { __args?: {filter?: (categories_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    categories_by_id?: (categoriesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    categories_by_version?: (version_categoriesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    courses?: (coursesGenqlSelection & { __args?: {filter?: (courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_aggregated?: (courses_aggregatedGenqlSelection & { __args?: {filter?: (courses_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles?: (courses_bundlesGenqlSelection & { __args?: {filter?: (courses_bundles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_aggregated?: (courses_bundles_aggregatedGenqlSelection & { __args?: {filter?: (courses_bundles_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_by_id?: (courses_bundlesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    courses_bundles_by_version?: (version_courses_bundlesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    courses_bundles_courses?: (courses_bundles_coursesGenqlSelection & { __args?: {filter?: (courses_bundles_courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_courses_aggregated?: (courses_bundles_courses_aggregatedGenqlSelection & { __args?: {filter?: (courses_bundles_courses_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_courses_by_id?: (courses_bundles_coursesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    courses_bundles_courses_by_version?: (version_courses_bundles_coursesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    courses_bundles_directus_users?: (courses_bundles_directus_usersGenqlSelection & { __args?: {filter?: (courses_bundles_directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_directus_users_aggregated?: (courses_bundles_directus_users_aggregatedGenqlSelection & { __args?: {filter?: (courses_bundles_directus_users_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_bundles_directus_users_by_id?: (courses_bundles_directus_usersGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    courses_bundles_directus_users_by_version?: (version_courses_bundles_directus_usersGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    courses_by_id?: (coursesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    courses_by_version?: (version_coursesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    home_page?: (home_pageGenqlSelection & { __args?: {version?: (Scalars['String'] | null)} })
    home_page_by_version?: (version_home_pageGenqlSelection & { __args: {version: Scalars['String']} })
    home_page_categories?: (home_page_categoriesGenqlSelection & { __args?: {filter?: (home_page_categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    home_page_categories_aggregated?: (home_page_categories_aggregatedGenqlSelection & { __args?: {filter?: (home_page_categories_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    home_page_categories_by_id?: (home_page_categoriesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    home_page_categories_by_version?: (version_home_page_categoriesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    instructors?: (instructorsGenqlSelection & { __args?: {filter?: (instructors_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    instructors_aggregated?: (instructors_aggregatedGenqlSelection & { __args?: {filter?: (instructors_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    instructors_by_id?: (instructorsGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    instructors_by_version?: (version_instructorsGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    metrics?: (metricsGenqlSelection & { __args?: {version?: (Scalars['String'] | null)} })
    metrics_by_version?: (version_metricsGenqlSelection & { __args: {version: Scalars['String']} })
    organizations?: (organizationsGenqlSelection & { __args?: {filter?: (organizations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    organizations_aggregated?: (organizations_aggregatedGenqlSelection & { __args?: {filter?: (organizations_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    organizations_by_id?: (organizationsGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    organizations_by_version?: (version_organizationsGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    subscription_packages?: (subscription_packagesGenqlSelection & { __args?: {filter?: (subscription_packages_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    subscription_packages_aggregated?: (subscription_packages_aggregatedGenqlSelection & { __args?: {filter?: (subscription_packages_filter | null), groupBy?: ((Scalars['String'] | null)[] | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    subscription_packages_by_id?: (subscription_packagesGenqlSelection & { __args: {id: Scalars['ID'], version?: (Scalars['String'] | null)} })
    subscription_packages_by_version?: (version_subscription_packagesGenqlSelection & { __args: {id: Scalars['ID'], version: Scalars['String']} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface SubscriptionGenqlSelection{
    banners_mutated?: (banners_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    categories_mutated?: (categories_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    courses_bundles_courses_mutated?: (courses_bundles_courses_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    courses_bundles_directus_users_mutated?: (courses_bundles_directus_users_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    courses_bundles_mutated?: (courses_bundles_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    courses_mutated?: (courses_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_access_mutated?: (directus_access_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_activity_mutated?: (directus_activity_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_comments_mutated?: (directus_comments_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_dashboards_mutated?: (directus_dashboards_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_files_mutated?: (directus_files_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_flows_mutated?: (directus_flows_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_folders_mutated?: (directus_folders_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_notifications_mutated?: (directus_notifications_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_operations_mutated?: (directus_operations_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_panels_mutated?: (directus_panels_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_permissions_mutated?: (directus_permissions_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_policies_mutated?: (directus_policies_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_presets_mutated?: (directus_presets_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_revisions_mutated?: (directus_revisions_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_roles_mutated?: (directus_roles_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_settings_mutated?: (directus_settings_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_shares_mutated?: (directus_shares_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_translations_mutated?: (directus_translations_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_users_mutated?: (directus_users_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_versions_mutated?: (directus_versions_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    directus_webhooks_mutated?: (directus_webhooks_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    home_page_categories_mutated?: (home_page_categories_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    home_page_mutated?: (home_page_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    instructors_mutated?: (instructors_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    metrics_mutated?: (metrics_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    organizations_mutated?: (organizations_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    subscription_packages_mutated?: (subscription_packages_mutatedGenqlSelection & { __args?: {event?: (EventEnum | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface bannersGenqlSelection{
    banner_image?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    end_date?: boolean | number
    end_date_func?: datetime_functionsGenqlSelection
    id?: boolean | number
    is_active?: boolean | number
    link_url?: boolean | number
    position?: boolean | number
    size?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    start_date_func?: datetime_functionsGenqlSelection
    status?: boolean | number
    target_blank?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface banners_aggregatedGenqlSelection{
    avg?: banners_aggregated_fieldsGenqlSelection
    avgDistinct?: banners_aggregated_fieldsGenqlSelection
    count?: banners_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: banners_aggregated_countGenqlSelection
    group?: boolean | number
    max?: banners_aggregated_fieldsGenqlSelection
    min?: banners_aggregated_fieldsGenqlSelection
    sum?: banners_aggregated_fieldsGenqlSelection
    sumDistinct?: banners_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface banners_aggregated_countGenqlSelection{
    banner_image?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    link_url?: boolean | number
    position?: boolean | number
    size?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    target_blank?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface banners_aggregated_fieldsGenqlSelection{
    display_order?: boolean | number
    id?: boolean | number
    sort?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface banners_filter {_and?: ((banners_filter | null)[] | null),_or?: ((banners_filter | null)[] | null),banner_image?: (directus_files_filter | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),description_ar?: (string_filter_operators | null),description_en?: (string_filter_operators | null),display_order?: (number_filter_operators | null),end_date?: (date_filter_operators | null),end_date_func?: (datetime_function_filter_operators | null),id?: (number_filter_operators | null),is_active?: (boolean_filter_operators | null),link_url?: (string_filter_operators | null),position?: (string_filter_operators | null),size?: (string_filter_operators | null),sort?: (number_filter_operators | null),start_date?: (date_filter_operators | null),start_date_func?: (datetime_function_filter_operators | null),status?: (string_filter_operators | null),target_blank?: (boolean_filter_operators | null),title_ar?: (string_filter_operators | null),title_en?: (string_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface banners_mutatedGenqlSelection{
    data?: bannersGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface big_int_filter_operators {_between?: ((Scalars['GraphQLBigInt'] | null)[] | null),_eq?: (Scalars['GraphQLBigInt'] | null),_gt?: (Scalars['GraphQLBigInt'] | null),_gte?: (Scalars['GraphQLBigInt'] | null),_in?: ((Scalars['GraphQLBigInt'] | null)[] | null),_lt?: (Scalars['GraphQLBigInt'] | null),_lte?: (Scalars['GraphQLBigInt'] | null),_nbetween?: ((Scalars['GraphQLBigInt'] | null)[] | null),_neq?: (Scalars['GraphQLBigInt'] | null),_nin?: ((Scalars['GraphQLBigInt'] | null)[] | null),_nnull?: (Scalars['Boolean'] | null),_null?: (Scalars['Boolean'] | null)}

export interface boolean_filter_operators {_eq?: (Scalars['Boolean'] | null),_neq?: (Scalars['Boolean'] | null),_nnull?: (Scalars['Boolean'] | null),_null?: (Scalars['Boolean'] | null)}

export interface categoriesGenqlSelection{
    course_count?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    icon?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface categories_aggregatedGenqlSelection{
    avg?: categories_aggregated_fieldsGenqlSelection
    avgDistinct?: categories_aggregated_fieldsGenqlSelection
    count?: categories_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: categories_aggregated_countGenqlSelection
    group?: boolean | number
    max?: categories_aggregated_fieldsGenqlSelection
    min?: categories_aggregated_fieldsGenqlSelection
    sum?: categories_aggregated_fieldsGenqlSelection
    sumDistinct?: categories_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface categories_aggregated_countGenqlSelection{
    course_count?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface categories_aggregated_fieldsGenqlSelection{
    course_count?: boolean | number
    id?: boolean | number
    sort?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface categories_filter {_and?: ((categories_filter | null)[] | null),_or?: ((categories_filter | null)[] | null),course_count?: (number_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),icon?: (directus_files_filter | null),id?: (number_filter_operators | null),name_ar?: (string_filter_operators | null),name_en?: (string_filter_operators | null),sort?: (number_filter_operators | null),status?: (string_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface categories_mutatedGenqlSelection{
    data?: categoriesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface count_function_filter_operators {count?: (number_filter_operators | null)}

export interface count_functionsGenqlSelection{
    count?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface coursesGenqlSelection{
    category_id?: (categoriesGenqlSelection & { __args?: {filter?: (categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    description_ar?: boolean | number
    description_en?: boolean | number
    duration?: boolean | number
    id?: boolean | number
    instructor_id?: (instructorsGenqlSelection & { __args?: {filter?: (instructors_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    is_free?: boolean | number
    level?: boolean | number
    price?: boolean | number
    rating?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    thumbnail_image?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    title_ar?: boolean | number
    title_en?: boolean | number
    total_students?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_aggregatedGenqlSelection{
    avg?: courses_aggregated_fieldsGenqlSelection
    avgDistinct?: courses_aggregated_fieldsGenqlSelection
    count?: courses_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: courses_aggregated_countGenqlSelection
    group?: boolean | number
    max?: courses_aggregated_fieldsGenqlSelection
    min?: courses_aggregated_fieldsGenqlSelection
    sum?: courses_aggregated_fieldsGenqlSelection
    sumDistinct?: courses_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_aggregated_countGenqlSelection{
    category_id?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    duration?: boolean | number
    id?: boolean | number
    instructor_id?: boolean | number
    is_free?: boolean | number
    level?: boolean | number
    price?: boolean | number
    rating?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    thumbnail_image?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    total_students?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_aggregated_fieldsGenqlSelection{
    category_id?: boolean | number
    id?: boolean | number
    instructor_id?: boolean | number
    price?: boolean | number
    rating?: boolean | number
    sort?: boolean | number
    total_students?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundlesGenqlSelection{
    bundle_courses?: (courses_bundles_coursesGenqlSelection & { __args?: {filter?: (courses_bundles_courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    bundle_courses_func?: count_functionsGenqlSelection
    bundle_name?: boolean | number
    bundle_users?: (courses_bundles_directus_usersGenqlSelection & { __args?: {filter?: (courses_bundles_directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    bundle_users_func?: count_functionsGenqlSelection
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    end_date?: boolean | number
    end_date_func?: datetime_functionsGenqlSelection
    id?: boolean | number
    organization_id?: (organizationsGenqlSelection & { __args?: {filter?: (organizations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    sort?: boolean | number
    start_date?: boolean | number
    start_date_func?: datetime_functionsGenqlSelection
    status?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_aggregatedGenqlSelection{
    avg?: courses_bundles_aggregated_fieldsGenqlSelection
    avgDistinct?: courses_bundles_aggregated_fieldsGenqlSelection
    count?: courses_bundles_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: courses_bundles_aggregated_countGenqlSelection
    group?: boolean | number
    max?: courses_bundles_aggregated_fieldsGenqlSelection
    min?: courses_bundles_aggregated_fieldsGenqlSelection
    sum?: courses_bundles_aggregated_fieldsGenqlSelection
    sumDistinct?: courses_bundles_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_aggregated_countGenqlSelection{
    bundle_courses?: boolean | number
    bundle_name?: boolean | number
    bundle_users?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    organization_id?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_aggregated_fieldsGenqlSelection{
    id?: boolean | number
    organization_id?: boolean | number
    sort?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_coursesGenqlSelection{
    courses_bundles_id?: (courses_bundlesGenqlSelection & { __args?: {filter?: (courses_bundles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    courses_id?: (coursesGenqlSelection & { __args?: {filter?: (courses_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_courses_aggregatedGenqlSelection{
    avg?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    avgDistinct?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    count?: courses_bundles_courses_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: courses_bundles_courses_aggregated_countGenqlSelection
    group?: boolean | number
    max?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    min?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    sum?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    sumDistinct?: courses_bundles_courses_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_courses_aggregated_countGenqlSelection{
    courses_bundles_id?: boolean | number
    courses_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_courses_aggregated_fieldsGenqlSelection{
    courses_bundles_id?: boolean | number
    courses_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_courses_filter {_and?: ((courses_bundles_courses_filter | null)[] | null),_or?: ((courses_bundles_courses_filter | null)[] | null),courses_bundles_id?: (courses_bundles_filter | null),courses_id?: (courses_filter | null),id?: (number_filter_operators | null)}

export interface courses_bundles_courses_mutatedGenqlSelection{
    data?: courses_bundles_coursesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_courses_quantifier_filter {_and?: ((courses_bundles_courses_filter | null)[] | null),_none?: (courses_bundles_courses_filter | null),_or?: ((courses_bundles_courses_filter | null)[] | null),_some?: (courses_bundles_courses_filter | null),courses_bundles_id?: (courses_bundles_filter | null),courses_id?: (courses_filter | null),id?: (number_filter_operators | null)}

export interface courses_bundles_directus_usersGenqlSelection{
    courses_bundles_id?: (courses_bundlesGenqlSelection & { __args?: {filter?: (courses_bundles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    directus_users_id?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_directus_users_aggregatedGenqlSelection{
    avg?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    avgDistinct?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    count?: courses_bundles_directus_users_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: courses_bundles_directus_users_aggregated_countGenqlSelection
    group?: boolean | number
    max?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    min?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    sum?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    sumDistinct?: courses_bundles_directus_users_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_directus_users_aggregated_countGenqlSelection{
    courses_bundles_id?: boolean | number
    directus_users_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_directus_users_aggregated_fieldsGenqlSelection{
    courses_bundles_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_directus_users_filter {_and?: ((courses_bundles_directus_users_filter | null)[] | null),_or?: ((courses_bundles_directus_users_filter | null)[] | null),courses_bundles_id?: (courses_bundles_filter | null),directus_users_id?: (directus_users_filter | null),id?: (number_filter_operators | null)}

export interface courses_bundles_directus_users_mutatedGenqlSelection{
    data?: courses_bundles_directus_usersGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_bundles_directus_users_quantifier_filter {_and?: ((courses_bundles_directus_users_filter | null)[] | null),_none?: (courses_bundles_directus_users_filter | null),_or?: ((courses_bundles_directus_users_filter | null)[] | null),_some?: (courses_bundles_directus_users_filter | null),courses_bundles_id?: (courses_bundles_filter | null),directus_users_id?: (directus_users_filter | null),id?: (number_filter_operators | null)}

export interface courses_bundles_filter {_and?: ((courses_bundles_filter | null)[] | null),_or?: ((courses_bundles_filter | null)[] | null),bundle_courses?: (courses_bundles_courses_quantifier_filter | null),bundle_courses_func?: (count_function_filter_operators | null),bundle_name?: (string_filter_operators | null),bundle_users?: (courses_bundles_directus_users_quantifier_filter | null),bundle_users_func?: (count_function_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),end_date?: (date_filter_operators | null),end_date_func?: (datetime_function_filter_operators | null),id?: (number_filter_operators | null),organization_id?: (organizations_filter | null),sort?: (number_filter_operators | null),start_date?: (date_filter_operators | null),start_date_func?: (datetime_function_filter_operators | null),status?: (string_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface courses_bundles_mutatedGenqlSelection{
    data?: courses_bundlesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface courses_filter {_and?: ((courses_filter | null)[] | null),_or?: ((courses_filter | null)[] | null),category_id?: (categories_filter | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),description_ar?: (string_filter_operators | null),description_en?: (string_filter_operators | null),duration?: (string_filter_operators | null),id?: (number_filter_operators | null),instructor_id?: (instructors_filter | null),is_free?: (boolean_filter_operators | null),level?: (string_filter_operators | null),price?: (number_filter_operators | null),rating?: (number_filter_operators | null),sort?: (number_filter_operators | null),status?: (string_filter_operators | null),thumbnail_image?: (directus_files_filter | null),title_ar?: (string_filter_operators | null),title_en?: (string_filter_operators | null),total_students?: (number_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface courses_mutatedGenqlSelection{
    data?: coursesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface create_banners_input {banner_image?: (create_directus_files_input | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),display_order?: (Scalars['Int'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),link_url?: (Scalars['String'] | null),position?: (Scalars['String'] | null),size?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),target_blank: Scalars['Boolean'],title_ar: Scalars['String'],title_en: Scalars['String'],user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null)}

export interface create_categories_input {course_count?: (Scalars['Int'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),icon?: (create_directus_files_input | null),id?: (Scalars['ID'] | null),name_ar?: (Scalars['String'] | null),name_en?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),status?: (Scalars['String'] | null),user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null)}

export interface create_courses_bundles_courses_input {courses_bundles_id?: (create_courses_bundles_input | null),courses_id?: (create_courses_input | null),id?: (Scalars['ID'] | null)}

export interface create_courses_bundles_directus_users_input {courses_bundles_id?: (create_courses_bundles_input | null),directus_users_id?: (create_directus_users_input | null),id?: (Scalars['ID'] | null)}

export interface create_courses_bundles_input {bundle_courses?: ((create_courses_bundles_courses_input | null)[] | null),bundle_name?: (Scalars['String'] | null),bundle_users?: ((create_courses_bundles_directus_users_input | null)[] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),organization_id?: (create_organizations_input | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null)}

export interface create_courses_input {category_id?: (create_categories_input | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),duration?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),instructor_id?: (create_instructors_input | null),is_free?: (Scalars['Boolean'] | null),level?: (Scalars['String'] | null),price?: (Scalars['Float'] | null),rating?: (Scalars['Float'] | null),sort?: (Scalars['Int'] | null),status?: (Scalars['String'] | null),thumbnail_image?: (create_directus_files_input | null),title_ar: Scalars['String'],title_en: Scalars['String'],total_students?: (Scalars['Int'] | null),user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null)}

export interface create_directus_access_input {id?: (Scalars['ID'] | null),policy?: (create_directus_policies_input | null),role?: (create_directus_roles_input | null),sort?: (Scalars['Int'] | null),user?: (create_directus_users_input | null)}

export interface create_directus_files_input {charset?: (Scalars['String'] | null),created_on?: (Scalars['Date'] | null),description?: (Scalars['String'] | null),duration?: (Scalars['Int'] | null),embed?: (Scalars['String'] | null),filename_disk?: (Scalars['String'] | null),filename_download: Scalars['String'],filesize?: (Scalars['GraphQLBigInt'] | null),focal_point_x?: (Scalars['Int'] | null),focal_point_y?: (Scalars['Int'] | null),folder?: (create_directus_folders_input | null),height?: (Scalars['Int'] | null),id?: (Scalars['ID'] | null),location?: (Scalars['String'] | null),metadata?: (Scalars['JSON'] | null),modified_by?: (create_directus_users_input | null),modified_on?: (Scalars['Date'] | null),storage: Scalars['String'],tags?: (Scalars['JSON'] | null),title?: (Scalars['String'] | null),tus_data?: (Scalars['JSON'] | null),tus_id?: (Scalars['String'] | null),type?: (Scalars['String'] | null),uploaded_by?: (create_directus_users_input | null),uploaded_on?: (Scalars['Date'] | null),width?: (Scalars['Int'] | null)}

export interface create_directus_folders_input {id?: (Scalars['ID'] | null),name: Scalars['String'],parent?: (create_directus_folders_input | null)}

export interface create_directus_permissions_input {action: Scalars['String'],collection: Scalars['String'],fields?: ((Scalars['String'] | null)[] | null),id?: (Scalars['ID'] | null),permissions?: (Scalars['JSON'] | null),policy?: (create_directus_policies_input | null),presets?: (Scalars['JSON'] | null),validation?: (Scalars['JSON'] | null)}

export interface create_directus_policies_input {admin_access: Scalars['Boolean'],app_access: Scalars['Boolean'],description?: (Scalars['String'] | null),
/** $t:field_options.directus_policies.enforce_tfa */
enforce_tfa: Scalars['Boolean'],icon?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),ip_access?: ((Scalars['String'] | null)[] | null),name: Scalars['String'],permissions?: ((create_directus_permissions_input | null)[] | null),roles?: ((create_directus_access_input | null)[] | null),users?: ((create_directus_access_input | null)[] | null)}

export interface create_directus_roles_input {children?: ((create_directus_roles_input | null)[] | null),description?: (Scalars['String'] | null),icon?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),name: Scalars['String'],parent?: (create_directus_roles_input | null),policies?: ((create_directus_access_input | null)[] | null),users?: ((create_directus_users_input | null)[] | null)}

export interface create_directus_users_input {appearance?: (Scalars['String'] | null),auth_data?: (Scalars['JSON'] | null),avatar?: (create_directus_files_input | null),description?: (Scalars['String'] | null),email?: (Scalars['String'] | null),email_notifications?: (Scalars['Boolean'] | null),external_identifier?: (Scalars['String'] | null),first_name?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),language?: (Scalars['String'] | null),last_access?: (Scalars['Date'] | null),last_name?: (Scalars['String'] | null),last_page?: (Scalars['String'] | null),location?: (Scalars['String'] | null),password?: (Scalars['Hash'] | null),policies?: ((create_directus_access_input | null)[] | null),provider?: (Scalars['String'] | null),role?: (create_directus_roles_input | null),status?: (Scalars['String'] | null),tags?: (Scalars['JSON'] | null),tfa_secret?: (Scalars['Hash'] | null),theme_dark?: (Scalars['String'] | null),theme_dark_overrides?: (Scalars['JSON'] | null),theme_light?: (Scalars['String'] | null),theme_light_overrides?: (Scalars['JSON'] | null),title?: (Scalars['String'] | null),token?: (Scalars['Hash'] | null)}

export interface create_home_page_categories_input {categories_id?: (create_categories_input | null),home_page_id?: (create_home_page_input | null),id?: (Scalars['ID'] | null)}

export interface create_home_page_input {about_description_ar?: (Scalars['String'] | null),about_description_en?: (Scalars['String'] | null),about_image_one?: (create_directus_files_input | null),about_image_two?: (create_directus_files_input | null),about_title_ar?: (Scalars['String'] | null),about_title_en?: (Scalars['String'] | null),categories_title_ar?: (Scalars['String'] | null),categories_title_en?: (Scalars['String'] | null),hero_image?: (create_directus_files_input | null),hero_subtitle_ar?: (Scalars['String'] | null),hero_subtitle_en?: (Scalars['String'] | null),hero_title_ar?: (Scalars['String'] | null),hero_title_en?: (Scalars['String'] | null),home_categories?: ((create_home_page_categories_input | null)[] | null),id?: (Scalars['ID'] | null)}

export interface create_instructors_input {bio_ar?: (Scalars['String'] | null),bio_en?: (Scalars['String'] | null),created_at?: (Scalars['Date'] | null),email: Scalars['String'],id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),name_ar: Scalars['String'],name_en: Scalars['String'],phone?: (Scalars['String'] | null),profile_img?: (create_directus_files_input | null),rating?: (Scalars['Float'] | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),total_courses?: (Scalars['Int'] | null),total_students?: (Scalars['Int'] | null),updated_at?: (Scalars['Date'] | null)}

export interface create_organizations_input {arabic_days_count?: (Scalars['Int'] | null),contact_email?: (Scalars['String'] | null),contact_phone?: (Scalars['String'] | null),currency?: (Scalars['String'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),logo?: (create_directus_files_input | null),name_ar: Scalars['String'],name_en: Scalars['String'],price?: (Scalars['Float'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),student_count?: (Scalars['Int'] | null),subscription_type?: (Scalars['String'] | null),supported_countries?: (Scalars['JSON'] | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null),verified_status?: (Scalars['String'] | null),virtual_subscription: Scalars['Boolean']}

export interface create_subscription_packages_input {currency?: (Scalars['String'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),display_order?: (Scalars['Int'] | null),duration: Scalars['Int'],end_date?: (Scalars['Date'] | null),features?: (Scalars['JSON'] | null),icon?: (create_directus_files_input | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),is_popular: Scalars['Boolean'],is_virtual: Scalars['Boolean'],max_courses?: (Scalars['Int'] | null),max_storage?: (Scalars['GraphQLBigInt'] | null),max_users?: (Scalars['Int'] | null),package_type?: (Scalars['String'] | null),price: Scalars['Float'],share_popular: Scalars['Boolean'],short_description_ar?: (Scalars['String'] | null),short_description_en?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),supported_countries?: (Scalars['JSON'] | null),thumbnail_image?: (create_directus_files_input | null),title_ar: Scalars['String'],title_en: Scalars['String'],trial_days: Scalars['Int'],user_created?: (create_directus_users_input | null),user_updated?: (create_directus_users_input | null)}

export interface date_filter_operators {_between?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_eq?: (Scalars['String'] | null),_gt?: (Scalars['String'] | null),_gte?: (Scalars['String'] | null),_in?: ((Scalars['String'] | null)[] | null),_lt?: (Scalars['String'] | null),_lte?: (Scalars['String'] | null),_nbetween?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_neq?: (Scalars['String'] | null),_nin?: ((Scalars['String'] | null)[] | null),_nnull?: (Scalars['Boolean'] | null),_null?: (Scalars['Boolean'] | null)}

export interface datetime_function_filter_operators {day?: (number_filter_operators | null),hour?: (number_filter_operators | null),minute?: (number_filter_operators | null),month?: (number_filter_operators | null),second?: (number_filter_operators | null),week?: (number_filter_operators | null),weekday?: (number_filter_operators | null),year?: (number_filter_operators | null)}

export interface datetime_functionsGenqlSelection{
    day?: boolean | number
    hour?: boolean | number
    minute?: boolean | number
    month?: boolean | number
    second?: boolean | number
    week?: boolean | number
    weekday?: boolean | number
    year?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface delete_manyGenqlSelection{
    ids?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface delete_oneGenqlSelection{
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_accessGenqlSelection{
    id?: boolean | number
    policy?: (directus_policiesGenqlSelection & { __args?: {filter?: (directus_policies_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    role?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    sort?: boolean | number
    user?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_access_filter {_and?: ((directus_access_filter | null)[] | null),_or?: ((directus_access_filter | null)[] | null),id?: (id_filter_operators | null),policy?: (directus_policies_filter | null),role?: (directus_roles_filter | null),sort?: (number_filter_operators | null),user?: (directus_users_filter | null)}

export interface directus_access_mutatedGenqlSelection{
    data?: directus_accessGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_access_quantifier_filter {_and?: ((directus_access_filter | null)[] | null),_none?: (directus_access_filter | null),_or?: ((directus_access_filter | null)[] | null),_some?: (directus_access_filter | null),id?: (id_filter_operators | null),policy?: (directus_policies_filter | null),role?: (directus_roles_filter | null),sort?: (number_filter_operators | null),user?: (directus_users_filter | null)}

export interface directus_activityGenqlSelection{
    action?: boolean | number
    collection?: boolean | number
    id?: boolean | number
    ip?: boolean | number
    item?: boolean | number
    origin?: boolean | number
    revisions?: (directus_revisionsGenqlSelection & { __args?: {filter?: (directus_revisions_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    revisions_func?: count_functionsGenqlSelection
    timestamp?: boolean | number
    timestamp_func?: datetime_functionsGenqlSelection
    user?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_agent?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_activity_filter {_and?: ((directus_activity_filter | null)[] | null),_or?: ((directus_activity_filter | null)[] | null),action?: (string_filter_operators | null),collection?: (string_filter_operators | null),id?: (number_filter_operators | null),ip?: (string_filter_operators | null),item?: (string_filter_operators | null),origin?: (string_filter_operators | null),revisions?: (directus_revisions_quantifier_filter | null),revisions_func?: (count_function_filter_operators | null),timestamp?: (date_filter_operators | null),timestamp_func?: (datetime_function_filter_operators | null),user?: (directus_users_filter | null),user_agent?: (string_filter_operators | null)}

export interface directus_activity_mutatedGenqlSelection{
    data?: directus_activityGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_commentsGenqlSelection{
    collection?: boolean | number
    comment?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    id?: boolean | number
    item?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_comments_mutatedGenqlSelection{
    data?: directus_commentsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_dashboardsGenqlSelection{
    color?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    icon?: boolean | number
    id?: boolean | number
    name?: boolean | number
    note?: boolean | number
    panels?: (directus_panelsGenqlSelection & { __args?: {filter?: (directus_panels_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    panels_func?: count_functionsGenqlSelection
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_dashboards_filter {_and?: ((directus_dashboards_filter | null)[] | null),_or?: ((directus_dashboards_filter | null)[] | null),color?: (string_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),note?: (string_filter_operators | null),panels?: (directus_panels_quantifier_filter | null),panels_func?: (count_function_filter_operators | null),user_created?: (directus_users_filter | null)}

export interface directus_dashboards_mutatedGenqlSelection{
    data?: directus_dashboardsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_filesGenqlSelection{
    charset?: boolean | number
    created_on?: boolean | number
    created_on_func?: datetime_functionsGenqlSelection
    description?: boolean | number
    duration?: boolean | number
    embed?: boolean | number
    filename_disk?: boolean | number
    filename_download?: boolean | number
    filesize?: boolean | number
    focal_point_x?: boolean | number
    focal_point_y?: boolean | number
    folder?: (directus_foldersGenqlSelection & { __args?: {filter?: (directus_folders_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    height?: boolean | number
    id?: boolean | number
    location?: boolean | number
    metadata?: boolean | number
    metadata_func?: count_functionsGenqlSelection
    modified_by?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    modified_on?: boolean | number
    modified_on_func?: datetime_functionsGenqlSelection
    storage?: boolean | number
    tags?: boolean | number
    tags_func?: count_functionsGenqlSelection
    title?: boolean | number
    tus_data?: boolean | number
    tus_data_func?: count_functionsGenqlSelection
    tus_id?: boolean | number
    type?: boolean | number
    uploaded_by?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    uploaded_on?: boolean | number
    uploaded_on_func?: datetime_functionsGenqlSelection
    width?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_files_filter {_and?: ((directus_files_filter | null)[] | null),_or?: ((directus_files_filter | null)[] | null),charset?: (string_filter_operators | null),created_on?: (date_filter_operators | null),created_on_func?: (datetime_function_filter_operators | null),description?: (string_filter_operators | null),duration?: (number_filter_operators | null),embed?: (string_filter_operators | null),filename_disk?: (string_filter_operators | null),filename_download?: (string_filter_operators | null),filesize?: (big_int_filter_operators | null),focal_point_x?: (number_filter_operators | null),focal_point_y?: (number_filter_operators | null),folder?: (directus_folders_filter | null),height?: (number_filter_operators | null),id?: (id_filter_operators | null),location?: (string_filter_operators | null),metadata?: (string_filter_operators | null),metadata_func?: (count_function_filter_operators | null),modified_by?: (directus_users_filter | null),modified_on?: (date_filter_operators | null),modified_on_func?: (datetime_function_filter_operators | null),storage?: (string_filter_operators | null),tags?: (string_filter_operators | null),tags_func?: (count_function_filter_operators | null),title?: (string_filter_operators | null),tus_data?: (string_filter_operators | null),tus_data_func?: (count_function_filter_operators | null),tus_id?: (string_filter_operators | null),type?: (string_filter_operators | null),uploaded_by?: (directus_users_filter | null),uploaded_on?: (date_filter_operators | null),uploaded_on_func?: (datetime_function_filter_operators | null),width?: (number_filter_operators | null)}

export interface directus_files_mutatedGenqlSelection{
    data?: directus_filesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_flowsGenqlSelection{
    accountability?: boolean | number
    color?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    description?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    name?: boolean | number
    operation?: (directus_operationsGenqlSelection & { __args?: {filter?: (directus_operations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    operations?: (directus_operationsGenqlSelection & { __args?: {filter?: (directus_operations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    operations_func?: count_functionsGenqlSelection
    options?: boolean | number
    options_func?: count_functionsGenqlSelection
    status?: boolean | number
    trigger?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_flows_filter {_and?: ((directus_flows_filter | null)[] | null),_or?: ((directus_flows_filter | null)[] | null),accountability?: (string_filter_operators | null),color?: (string_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),description?: (string_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),operation?: (directus_operations_filter | null),operations?: (directus_operations_quantifier_filter | null),operations_func?: (count_function_filter_operators | null),options?: (string_filter_operators | null),options_func?: (count_function_filter_operators | null),status?: (string_filter_operators | null),trigger?: (string_filter_operators | null),user_created?: (directus_users_filter | null)}

export interface directus_flows_mutatedGenqlSelection{
    data?: directus_flowsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_foldersGenqlSelection{
    id?: boolean | number
    name?: boolean | number
    parent?: (directus_foldersGenqlSelection & { __args?: {filter?: (directus_folders_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_folders_filter {_and?: ((directus_folders_filter | null)[] | null),_or?: ((directus_folders_filter | null)[] | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),parent?: (directus_folders_filter | null)}

export interface directus_folders_mutatedGenqlSelection{
    data?: directus_foldersGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_notificationsGenqlSelection{
    collection?: boolean | number
    id?: boolean | number
    item?: boolean | number
    message?: boolean | number
    recipient?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    sender?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    status?: boolean | number
    subject?: boolean | number
    timestamp?: boolean | number
    timestamp_func?: datetime_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_notifications_mutatedGenqlSelection{
    data?: directus_notificationsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_operationsGenqlSelection{
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    flow?: (directus_flowsGenqlSelection & { __args?: {filter?: (directus_flows_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    key?: boolean | number
    name?: boolean | number
    options?: boolean | number
    options_func?: count_functionsGenqlSelection
    position_x?: boolean | number
    position_y?: boolean | number
    reject?: (directus_operationsGenqlSelection & { __args?: {filter?: (directus_operations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    resolve?: (directus_operationsGenqlSelection & { __args?: {filter?: (directus_operations_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    type?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_operations_filter {_and?: ((directus_operations_filter | null)[] | null),_or?: ((directus_operations_filter | null)[] | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),flow?: (directus_flows_filter | null),id?: (id_filter_operators | null),key?: (string_filter_operators | null),name?: (string_filter_operators | null),options?: (string_filter_operators | null),options_func?: (count_function_filter_operators | null),position_x?: (number_filter_operators | null),position_y?: (number_filter_operators | null),reject?: (directus_operations_filter | null),resolve?: (directus_operations_filter | null),type?: (string_filter_operators | null),user_created?: (directus_users_filter | null)}

export interface directus_operations_mutatedGenqlSelection{
    data?: directus_operationsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_operations_quantifier_filter {_and?: ((directus_operations_filter | null)[] | null),_none?: (directus_operations_filter | null),_or?: ((directus_operations_filter | null)[] | null),_some?: (directus_operations_filter | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),flow?: (directus_flows_filter | null),id?: (id_filter_operators | null),key?: (string_filter_operators | null),name?: (string_filter_operators | null),options?: (string_filter_operators | null),options_func?: (count_function_filter_operators | null),position_x?: (number_filter_operators | null),position_y?: (number_filter_operators | null),reject?: (directus_operations_filter | null),resolve?: (directus_operations_filter | null),type?: (string_filter_operators | null),user_created?: (directus_users_filter | null)}

export interface directus_panelsGenqlSelection{
    color?: boolean | number
    dashboard?: (directus_dashboardsGenqlSelection & { __args?: {filter?: (directus_dashboards_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    height?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    name?: boolean | number
    note?: boolean | number
    options?: boolean | number
    options_func?: count_functionsGenqlSelection
    position_x?: boolean | number
    position_y?: boolean | number
    show_header?: boolean | number
    type?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    width?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_panels_filter {_and?: ((directus_panels_filter | null)[] | null),_or?: ((directus_panels_filter | null)[] | null),color?: (string_filter_operators | null),dashboard?: (directus_dashboards_filter | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),height?: (number_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),note?: (string_filter_operators | null),options?: (string_filter_operators | null),options_func?: (count_function_filter_operators | null),position_x?: (number_filter_operators | null),position_y?: (number_filter_operators | null),show_header?: (boolean_filter_operators | null),type?: (string_filter_operators | null),user_created?: (directus_users_filter | null),width?: (number_filter_operators | null)}

export interface directus_panels_mutatedGenqlSelection{
    data?: directus_panelsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_panels_quantifier_filter {_and?: ((directus_panels_filter | null)[] | null),_none?: (directus_panels_filter | null),_or?: ((directus_panels_filter | null)[] | null),_some?: (directus_panels_filter | null),color?: (string_filter_operators | null),dashboard?: (directus_dashboards_filter | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),height?: (number_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),note?: (string_filter_operators | null),options?: (string_filter_operators | null),options_func?: (count_function_filter_operators | null),position_x?: (number_filter_operators | null),position_y?: (number_filter_operators | null),show_header?: (boolean_filter_operators | null),type?: (string_filter_operators | null),user_created?: (directus_users_filter | null),width?: (number_filter_operators | null)}

export interface directus_permissionsGenqlSelection{
    action?: boolean | number
    collection?: boolean | number
    fields?: boolean | number
    id?: boolean | number
    permissions?: boolean | number
    permissions_func?: count_functionsGenqlSelection
    policy?: (directus_policiesGenqlSelection & { __args?: {filter?: (directus_policies_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    presets?: boolean | number
    presets_func?: count_functionsGenqlSelection
    validation?: boolean | number
    validation_func?: count_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_permissions_filter {_and?: ((directus_permissions_filter | null)[] | null),_or?: ((directus_permissions_filter | null)[] | null),action?: (string_filter_operators | null),collection?: (string_filter_operators | null),fields?: (string_filter_operators | null),id?: (number_filter_operators | null),permissions?: (string_filter_operators | null),permissions_func?: (count_function_filter_operators | null),policy?: (directus_policies_filter | null),presets?: (string_filter_operators | null),presets_func?: (count_function_filter_operators | null),validation?: (string_filter_operators | null),validation_func?: (count_function_filter_operators | null)}

export interface directus_permissions_mutatedGenqlSelection{
    data?: directus_permissionsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_permissions_quantifier_filter {_and?: ((directus_permissions_filter | null)[] | null),_none?: (directus_permissions_filter | null),_or?: ((directus_permissions_filter | null)[] | null),_some?: (directus_permissions_filter | null),action?: (string_filter_operators | null),collection?: (string_filter_operators | null),fields?: (string_filter_operators | null),id?: (number_filter_operators | null),permissions?: (string_filter_operators | null),permissions_func?: (count_function_filter_operators | null),policy?: (directus_policies_filter | null),presets?: (string_filter_operators | null),presets_func?: (count_function_filter_operators | null),validation?: (string_filter_operators | null),validation_func?: (count_function_filter_operators | null)}

export interface directus_policiesGenqlSelection{
    admin_access?: boolean | number
    app_access?: boolean | number
    description?: boolean | number
    /** $t:field_options.directus_policies.enforce_tfa */
    enforce_tfa?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    ip_access?: boolean | number
    name?: boolean | number
    permissions?: (directus_permissionsGenqlSelection & { __args?: {filter?: (directus_permissions_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    permissions_func?: count_functionsGenqlSelection
    roles?: (directus_accessGenqlSelection & { __args?: {filter?: (directus_access_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    roles_func?: count_functionsGenqlSelection
    users?: (directus_accessGenqlSelection & { __args?: {filter?: (directus_access_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    users_func?: count_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_policies_filter {_and?: ((directus_policies_filter | null)[] | null),_or?: ((directus_policies_filter | null)[] | null),admin_access?: (boolean_filter_operators | null),app_access?: (boolean_filter_operators | null),description?: (string_filter_operators | null),enforce_tfa?: (boolean_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),ip_access?: (string_filter_operators | null),name?: (string_filter_operators | null),permissions?: (directus_permissions_quantifier_filter | null),permissions_func?: (count_function_filter_operators | null),roles?: (directus_access_quantifier_filter | null),roles_func?: (count_function_filter_operators | null),users?: (directus_access_quantifier_filter | null),users_func?: (count_function_filter_operators | null)}

export interface directus_policies_mutatedGenqlSelection{
    data?: directus_policiesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_presetsGenqlSelection{
    bookmark?: boolean | number
    collection?: boolean | number
    color?: boolean | number
    filter?: boolean | number
    filter_func?: count_functionsGenqlSelection
    icon?: boolean | number
    id?: boolean | number
    layout?: boolean | number
    layout_options?: boolean | number
    layout_options_func?: count_functionsGenqlSelection
    layout_query?: boolean | number
    layout_query_func?: count_functionsGenqlSelection
    refresh_interval?: boolean | number
    role?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    search?: boolean | number
    user?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_presets_mutatedGenqlSelection{
    data?: directus_presetsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_revisionsGenqlSelection{
    activity?: (directus_activityGenqlSelection & { __args?: {filter?: (directus_activity_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    collection?: boolean | number
    data?: boolean | number
    data_func?: count_functionsGenqlSelection
    delta?: boolean | number
    delta_func?: count_functionsGenqlSelection
    id?: boolean | number
    item?: boolean | number
    parent?: (directus_revisionsGenqlSelection & { __args?: {filter?: (directus_revisions_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    version?: (directus_versionsGenqlSelection & { __args?: {filter?: (directus_versions_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_revisions_filter {_and?: ((directus_revisions_filter | null)[] | null),_or?: ((directus_revisions_filter | null)[] | null),activity?: (directus_activity_filter | null),collection?: (string_filter_operators | null),data?: (string_filter_operators | null),data_func?: (count_function_filter_operators | null),delta?: (string_filter_operators | null),delta_func?: (count_function_filter_operators | null),id?: (number_filter_operators | null),item?: (string_filter_operators | null),parent?: (directus_revisions_filter | null),version?: (directus_versions_filter | null)}

export interface directus_revisions_mutatedGenqlSelection{
    data?: directus_revisionsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_revisions_quantifier_filter {_and?: ((directus_revisions_filter | null)[] | null),_none?: (directus_revisions_filter | null),_or?: ((directus_revisions_filter | null)[] | null),_some?: (directus_revisions_filter | null),activity?: (directus_activity_filter | null),collection?: (string_filter_operators | null),data?: (string_filter_operators | null),data_func?: (count_function_filter_operators | null),delta?: (string_filter_operators | null),delta_func?: (count_function_filter_operators | null),id?: (number_filter_operators | null),item?: (string_filter_operators | null),parent?: (directus_revisions_filter | null),version?: (directus_versions_filter | null)}

export interface directus_rolesGenqlSelection{
    children?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    children_func?: count_functionsGenqlSelection
    description?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    name?: boolean | number
    parent?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    policies?: (directus_accessGenqlSelection & { __args?: {filter?: (directus_access_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    policies_func?: count_functionsGenqlSelection
    users?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    users_func?: count_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_roles_filter {_and?: ((directus_roles_filter | null)[] | null),_or?: ((directus_roles_filter | null)[] | null),children?: (directus_roles_quantifier_filter | null),children_func?: (count_function_filter_operators | null),description?: (string_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),parent?: (directus_roles_filter | null),policies?: (directus_access_quantifier_filter | null),policies_func?: (count_function_filter_operators | null),users?: (directus_users_quantifier_filter | null),users_func?: (count_function_filter_operators | null)}

export interface directus_roles_mutatedGenqlSelection{
    data?: directus_rolesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_roles_quantifier_filter {_and?: ((directus_roles_filter | null)[] | null),_none?: (directus_roles_filter | null),_or?: ((directus_roles_filter | null)[] | null),_some?: (directus_roles_filter | null),children?: (directus_roles_quantifier_filter | null),children_func?: (count_function_filter_operators | null),description?: (string_filter_operators | null),icon?: (string_filter_operators | null),id?: (id_filter_operators | null),name?: (string_filter_operators | null),parent?: (directus_roles_filter | null),policies?: (directus_access_quantifier_filter | null),policies_func?: (count_function_filter_operators | null),users?: (directus_users_quantifier_filter | null),users_func?: (count_function_filter_operators | null)}

export interface directus_settingsGenqlSelection{
    auth_login_attempts?: boolean | number
    auth_password_policy?: boolean | number
    basemaps?: boolean | number
    basemaps_func?: count_functionsGenqlSelection
    custom_aspect_ratios?: boolean | number
    custom_aspect_ratios_func?: count_functionsGenqlSelection
    custom_css?: boolean | number
    default_appearance?: boolean | number
    default_language?: boolean | number
    default_theme_dark?: boolean | number
    default_theme_light?: boolean | number
    id?: boolean | number
    mapbox_key?: boolean | number
    module_bar?: boolean | number
    module_bar_func?: count_functionsGenqlSelection
    /** $t:field_options.directus_settings.project_color_note */
    project_color?: boolean | number
    project_descriptor?: boolean | number
    project_logo?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    project_name?: boolean | number
    project_url?: boolean | number
    public_background?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    public_favicon?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    public_foreground?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    public_note?: boolean | number
    /** $t:fields.directus_settings.public_registration_note */
    public_registration?: boolean | number
    /** $t:fields.directus_settings.public_registration_email_filter_note */
    public_registration_email_filter?: boolean | number
    public_registration_email_filter_func?: count_functionsGenqlSelection
    public_registration_role?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    /** $t:fields.directus_settings.public_registration_verify_email_note */
    public_registration_verify_email?: boolean | number
    report_bug_url?: boolean | number
    report_error_url?: boolean | number
    report_feature_url?: boolean | number
    storage_asset_presets?: boolean | number
    storage_asset_presets_func?: count_functionsGenqlSelection
    storage_asset_transform?: boolean | number
    storage_default_folder?: (directus_foldersGenqlSelection & { __args?: {filter?: (directus_folders_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    theme_dark_overrides?: boolean | number
    theme_dark_overrides_func?: count_functionsGenqlSelection
    theme_light_overrides?: boolean | number
    theme_light_overrides_func?: count_functionsGenqlSelection
    visual_editor_urls?: boolean | number
    visual_editor_urls_func?: count_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_settings_mutatedGenqlSelection{
    data?: directus_settingsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_sharesGenqlSelection{
    collection?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    /** $t:shared_leave_blank_for_unlimited */
    date_end?: boolean | number
    date_end_func?: datetime_functionsGenqlSelection
    /** $t:shared_leave_blank_for_unlimited */
    date_start?: boolean | number
    date_start_func?: datetime_functionsGenqlSelection
    id?: boolean | number
    item?: boolean | number
    /** $t:shared_leave_blank_for_unlimited */
    max_uses?: boolean | number
    name?: boolean | number
    /** $t:shared_leave_blank_for_passwordless_access */
    password?: boolean | number
    role?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    times_used?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_shares_mutatedGenqlSelection{
    data?: directus_sharesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_translationsGenqlSelection{
    id?: boolean | number
    key?: boolean | number
    language?: boolean | number
    value?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_translations_mutatedGenqlSelection{
    data?: directus_translationsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_usersGenqlSelection{
    appearance?: boolean | number
    auth_data?: boolean | number
    auth_data_func?: count_functionsGenqlSelection
    avatar?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    description?: boolean | number
    email?: boolean | number
    email_notifications?: boolean | number
    external_identifier?: boolean | number
    first_name?: boolean | number
    id?: boolean | number
    language?: boolean | number
    last_access?: boolean | number
    last_access_func?: datetime_functionsGenqlSelection
    last_name?: boolean | number
    last_page?: boolean | number
    location?: boolean | number
    password?: boolean | number
    policies?: (directus_accessGenqlSelection & { __args?: {filter?: (directus_access_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    policies_func?: count_functionsGenqlSelection
    provider?: boolean | number
    role?: (directus_rolesGenqlSelection & { __args?: {filter?: (directus_roles_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    status?: boolean | number
    tags?: boolean | number
    tags_func?: count_functionsGenqlSelection
    tfa_secret?: boolean | number
    theme_dark?: boolean | number
    theme_dark_overrides?: boolean | number
    theme_dark_overrides_func?: count_functionsGenqlSelection
    theme_light?: boolean | number
    theme_light_overrides?: boolean | number
    theme_light_overrides_func?: count_functionsGenqlSelection
    title?: boolean | number
    token?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_users_filter {_and?: ((directus_users_filter | null)[] | null),_or?: ((directus_users_filter | null)[] | null),appearance?: (string_filter_operators | null),auth_data?: (string_filter_operators | null),auth_data_func?: (count_function_filter_operators | null),avatar?: (directus_files_filter | null),description?: (string_filter_operators | null),email?: (string_filter_operators | null),email_notifications?: (boolean_filter_operators | null),external_identifier?: (string_filter_operators | null),first_name?: (string_filter_operators | null),id?: (id_filter_operators | null),language?: (string_filter_operators | null),last_access?: (date_filter_operators | null),last_access_func?: (datetime_function_filter_operators | null),last_name?: (string_filter_operators | null),last_page?: (string_filter_operators | null),location?: (string_filter_operators | null),password?: (hash_filter_operators | null),policies?: (directus_access_quantifier_filter | null),policies_func?: (count_function_filter_operators | null),provider?: (string_filter_operators | null),role?: (directus_roles_filter | null),status?: (string_filter_operators | null),tags?: (string_filter_operators | null),tags_func?: (count_function_filter_operators | null),tfa_secret?: (hash_filter_operators | null),theme_dark?: (string_filter_operators | null),theme_dark_overrides?: (string_filter_operators | null),theme_dark_overrides_func?: (count_function_filter_operators | null),theme_light?: (string_filter_operators | null),theme_light_overrides?: (string_filter_operators | null),theme_light_overrides_func?: (count_function_filter_operators | null),title?: (string_filter_operators | null),token?: (hash_filter_operators | null)}

export interface directus_users_mutatedGenqlSelection{
    data?: directus_usersGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_users_quantifier_filter {_and?: ((directus_users_filter | null)[] | null),_none?: (directus_users_filter | null),_or?: ((directus_users_filter | null)[] | null),_some?: (directus_users_filter | null),appearance?: (string_filter_operators | null),auth_data?: (string_filter_operators | null),auth_data_func?: (count_function_filter_operators | null),avatar?: (directus_files_filter | null),description?: (string_filter_operators | null),email?: (string_filter_operators | null),email_notifications?: (boolean_filter_operators | null),external_identifier?: (string_filter_operators | null),first_name?: (string_filter_operators | null),id?: (id_filter_operators | null),language?: (string_filter_operators | null),last_access?: (date_filter_operators | null),last_access_func?: (datetime_function_filter_operators | null),last_name?: (string_filter_operators | null),last_page?: (string_filter_operators | null),location?: (string_filter_operators | null),password?: (hash_filter_operators | null),policies?: (directus_access_quantifier_filter | null),policies_func?: (count_function_filter_operators | null),provider?: (string_filter_operators | null),role?: (directus_roles_filter | null),status?: (string_filter_operators | null),tags?: (string_filter_operators | null),tags_func?: (count_function_filter_operators | null),tfa_secret?: (hash_filter_operators | null),theme_dark?: (string_filter_operators | null),theme_dark_overrides?: (string_filter_operators | null),theme_dark_overrides_func?: (count_function_filter_operators | null),theme_light?: (string_filter_operators | null),theme_light_overrides?: (string_filter_operators | null),theme_light_overrides_func?: (count_function_filter_operators | null),title?: (string_filter_operators | null),token?: (hash_filter_operators | null)}

export interface directus_versionsGenqlSelection{
    collection?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    delta?: boolean | number
    delta_func?: count_functionsGenqlSelection
    hash?: boolean | number
    id?: boolean | number
    item?: boolean | number
    key?: boolean | number
    name?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_versions_filter {_and?: ((directus_versions_filter | null)[] | null),_or?: ((directus_versions_filter | null)[] | null),collection?: (string_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),delta?: (string_filter_operators | null),delta_func?: (count_function_filter_operators | null),hash?: (string_filter_operators | null),id?: (id_filter_operators | null),item?: (string_filter_operators | null),key?: (string_filter_operators | null),name?: (string_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface directus_versions_mutatedGenqlSelection{
    data?: directus_versionsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_webhooksGenqlSelection{
    actions?: boolean | number
    collections?: boolean | number
    data?: boolean | number
    headers?: boolean | number
    headers_func?: count_functionsGenqlSelection
    id?: boolean | number
    method?: boolean | number
    migrated_flow?: (directus_flowsGenqlSelection & { __args?: {filter?: (directus_flows_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    name?: boolean | number
    status?: boolean | number
    url?: boolean | number
    was_active_before_deprecation?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface directus_webhooks_mutatedGenqlSelection{
    data?: directus_webhooksGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface hash_filter_operators {_empty?: (Scalars['Boolean'] | null),_nempty?: (Scalars['Boolean'] | null),_nnull?: (Scalars['Boolean'] | null),_null?: (Scalars['Boolean'] | null)}

export interface home_pageGenqlSelection{
    about_description_ar?: boolean | number
    about_description_en?: boolean | number
    about_image_one?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    about_image_two?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    about_title_ar?: boolean | number
    about_title_en?: boolean | number
    categories_title_ar?: boolean | number
    categories_title_en?: boolean | number
    hero_image?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    hero_subtitle_ar?: boolean | number
    hero_subtitle_en?: boolean | number
    hero_title_ar?: boolean | number
    hero_title_en?: boolean | number
    home_categories?: (home_page_categoriesGenqlSelection & { __args?: {filter?: (home_page_categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categoriesGenqlSelection{
    categories_id?: (categoriesGenqlSelection & { __args?: {filter?: (categories_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    home_page_id?: (home_pageGenqlSelection & { __args?: {filter?: (home_page_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categories_aggregatedGenqlSelection{
    avg?: home_page_categories_aggregated_fieldsGenqlSelection
    avgDistinct?: home_page_categories_aggregated_fieldsGenqlSelection
    count?: home_page_categories_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: home_page_categories_aggregated_countGenqlSelection
    group?: boolean | number
    max?: home_page_categories_aggregated_fieldsGenqlSelection
    min?: home_page_categories_aggregated_fieldsGenqlSelection
    sum?: home_page_categories_aggregated_fieldsGenqlSelection
    sumDistinct?: home_page_categories_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categories_aggregated_countGenqlSelection{
    categories_id?: boolean | number
    home_page_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categories_aggregated_fieldsGenqlSelection{
    categories_id?: boolean | number
    home_page_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categories_filter {_and?: ((home_page_categories_filter | null)[] | null),_or?: ((home_page_categories_filter | null)[] | null),categories_id?: (categories_filter | null),home_page_id?: (home_page_filter | null),id?: (number_filter_operators | null)}

export interface home_page_categories_mutatedGenqlSelection{
    data?: home_page_categoriesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface home_page_categories_quantifier_filter {_and?: ((home_page_categories_filter | null)[] | null),_none?: (home_page_categories_filter | null),_or?: ((home_page_categories_filter | null)[] | null),_some?: (home_page_categories_filter | null),categories_id?: (categories_filter | null),home_page_id?: (home_page_filter | null),id?: (number_filter_operators | null)}

export interface home_page_filter {_and?: ((home_page_filter | null)[] | null),_or?: ((home_page_filter | null)[] | null),about_description_ar?: (string_filter_operators | null),about_description_en?: (string_filter_operators | null),about_image_one?: (directus_files_filter | null),about_image_two?: (directus_files_filter | null),about_title_ar?: (string_filter_operators | null),about_title_en?: (string_filter_operators | null),categories_title_ar?: (string_filter_operators | null),categories_title_en?: (string_filter_operators | null),hero_image?: (directus_files_filter | null),hero_subtitle_ar?: (string_filter_operators | null),hero_subtitle_en?: (string_filter_operators | null),hero_title_ar?: (string_filter_operators | null),hero_title_en?: (string_filter_operators | null),home_categories?: (home_page_categories_quantifier_filter | null),id?: (number_filter_operators | null)}

export interface home_page_mutatedGenqlSelection{
    data?: home_pageGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface id_filter_operators {_contains?: (Scalars['ID'] | null),_empty?: (Scalars['Boolean'] | null),_ends_with?: (Scalars['ID'] | null),_eq?: (Scalars['ID'] | null),_icontains?: (Scalars['ID'] | null),_iends_with?: (Scalars['ID'] | null),_in?: ((Scalars['ID'] | null)[] | null),_istarts_with?: (Scalars['ID'] | null),_ncontains?: (Scalars['ID'] | null),_nempty?: (Scalars['Boolean'] | null),_nends_with?: (Scalars['ID'] | null),_neq?: (Scalars['ID'] | null),_niends_with?: (Scalars['ID'] | null),_nin?: ((Scalars['ID'] | null)[] | null),_nistarts_with?: (Scalars['ID'] | null),_nnull?: (Scalars['Boolean'] | null),_nstarts_with?: (Scalars['ID'] | null),_null?: (Scalars['Boolean'] | null),_starts_with?: (Scalars['ID'] | null)}

export interface instructorsGenqlSelection{
    bio_ar?: boolean | number
    bio_en?: boolean | number
    created_at?: boolean | number
    created_at_func?: datetime_functionsGenqlSelection
    email?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    phone?: boolean | number
    profile_img?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    rating?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    total_courses?: boolean | number
    total_students?: boolean | number
    updated_at?: boolean | number
    updated_at_func?: datetime_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface instructors_aggregatedGenqlSelection{
    avg?: instructors_aggregated_fieldsGenqlSelection
    avgDistinct?: instructors_aggregated_fieldsGenqlSelection
    count?: instructors_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: instructors_aggregated_countGenqlSelection
    group?: boolean | number
    max?: instructors_aggregated_fieldsGenqlSelection
    min?: instructors_aggregated_fieldsGenqlSelection
    sum?: instructors_aggregated_fieldsGenqlSelection
    sumDistinct?: instructors_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface instructors_aggregated_countGenqlSelection{
    bio_ar?: boolean | number
    bio_en?: boolean | number
    created_at?: boolean | number
    email?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    phone?: boolean | number
    profile_img?: boolean | number
    rating?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    total_courses?: boolean | number
    total_students?: boolean | number
    updated_at?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface instructors_aggregated_fieldsGenqlSelection{
    id?: boolean | number
    rating?: boolean | number
    total_courses?: boolean | number
    total_students?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface instructors_filter {_and?: ((instructors_filter | null)[] | null),_or?: ((instructors_filter | null)[] | null),bio_ar?: (string_filter_operators | null),bio_en?: (string_filter_operators | null),created_at?: (date_filter_operators | null),created_at_func?: (datetime_function_filter_operators | null),email?: (string_filter_operators | null),id?: (number_filter_operators | null),is_active?: (boolean_filter_operators | null),name_ar?: (string_filter_operators | null),name_en?: (string_filter_operators | null),phone?: (string_filter_operators | null),profile_img?: (directus_files_filter | null),rating?: (number_filter_operators | null),title_ar?: (string_filter_operators | null),title_en?: (string_filter_operators | null),total_courses?: (number_filter_operators | null),total_students?: (number_filter_operators | null),updated_at?: (date_filter_operators | null),updated_at_func?: (datetime_function_filter_operators | null)}

export interface instructors_mutatedGenqlSelection{
    data?: instructorsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface metricsGenqlSelection{
    id?: boolean | number
    metrics?: boolean | number
    metrics_func?: count_functionsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface metrics_mutatedGenqlSelection{
    data?: metricsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface number_filter_operators {_between?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_eq?: (Scalars['GraphQLStringOrFloat'] | null),_gt?: (Scalars['GraphQLStringOrFloat'] | null),_gte?: (Scalars['GraphQLStringOrFloat'] | null),_in?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_lt?: (Scalars['GraphQLStringOrFloat'] | null),_lte?: (Scalars['GraphQLStringOrFloat'] | null),_nbetween?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_neq?: (Scalars['GraphQLStringOrFloat'] | null),_nin?: ((Scalars['GraphQLStringOrFloat'] | null)[] | null),_nnull?: (Scalars['Boolean'] | null),_null?: (Scalars['Boolean'] | null)}

export interface organizationsGenqlSelection{
    arabic_days_count?: boolean | number
    contact_email?: boolean | number
    contact_phone?: boolean | number
    currency?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    description_ar?: boolean | number
    description_en?: boolean | number
    end_date?: boolean | number
    end_date_func?: datetime_functionsGenqlSelection
    id?: boolean | number
    is_active?: boolean | number
    logo?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    name_ar?: boolean | number
    name_en?: boolean | number
    price?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    start_date_func?: datetime_functionsGenqlSelection
    status?: boolean | number
    student_count?: boolean | number
    subscription_type?: boolean | number
    supported_countries?: boolean | number
    supported_countries_func?: count_functionsGenqlSelection
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    verified_status?: boolean | number
    virtual_subscription?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface organizations_aggregatedGenqlSelection{
    avg?: organizations_aggregated_fieldsGenqlSelection
    avgDistinct?: organizations_aggregated_fieldsGenqlSelection
    count?: organizations_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: organizations_aggregated_countGenqlSelection
    group?: boolean | number
    max?: organizations_aggregated_fieldsGenqlSelection
    min?: organizations_aggregated_fieldsGenqlSelection
    sum?: organizations_aggregated_fieldsGenqlSelection
    sumDistinct?: organizations_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface organizations_aggregated_countGenqlSelection{
    arabic_days_count?: boolean | number
    contact_email?: boolean | number
    contact_phone?: boolean | number
    currency?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    logo?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    price?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    student_count?: boolean | number
    subscription_type?: boolean | number
    supported_countries?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    verified_status?: boolean | number
    virtual_subscription?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface organizations_aggregated_fieldsGenqlSelection{
    arabic_days_count?: boolean | number
    id?: boolean | number
    price?: boolean | number
    sort?: boolean | number
    student_count?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface organizations_filter {_and?: ((organizations_filter | null)[] | null),_or?: ((organizations_filter | null)[] | null),arabic_days_count?: (number_filter_operators | null),contact_email?: (string_filter_operators | null),contact_phone?: (string_filter_operators | null),currency?: (string_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),description_ar?: (string_filter_operators | null),description_en?: (string_filter_operators | null),end_date?: (date_filter_operators | null),end_date_func?: (datetime_function_filter_operators | null),id?: (number_filter_operators | null),is_active?: (boolean_filter_operators | null),logo?: (directus_files_filter | null),name_ar?: (string_filter_operators | null),name_en?: (string_filter_operators | null),price?: (number_filter_operators | null),sort?: (number_filter_operators | null),start_date?: (date_filter_operators | null),start_date_func?: (datetime_function_filter_operators | null),status?: (string_filter_operators | null),student_count?: (number_filter_operators | null),subscription_type?: (string_filter_operators | null),supported_countries?: (string_filter_operators | null),supported_countries_func?: (count_function_filter_operators | null),title_ar?: (string_filter_operators | null),title_en?: (string_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null),verified_status?: (string_filter_operators | null),virtual_subscription?: (boolean_filter_operators | null)}

export interface organizations_mutatedGenqlSelection{
    data?: organizationsGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface string_filter_operators {_contains?: (Scalars['String'] | null),_empty?: (Scalars['Boolean'] | null),_ends_with?: (Scalars['String'] | null),_eq?: (Scalars['String'] | null),_icontains?: (Scalars['String'] | null),_iends_with?: (Scalars['String'] | null),_in?: ((Scalars['String'] | null)[] | null),_istarts_with?: (Scalars['String'] | null),_ncontains?: (Scalars['String'] | null),_nempty?: (Scalars['Boolean'] | null),_nends_with?: (Scalars['String'] | null),_neq?: (Scalars['String'] | null),_niends_with?: (Scalars['String'] | null),_nin?: ((Scalars['String'] | null)[] | null),_nistarts_with?: (Scalars['String'] | null),_nnull?: (Scalars['Boolean'] | null),_nstarts_with?: (Scalars['String'] | null),_null?: (Scalars['Boolean'] | null),_starts_with?: (Scalars['String'] | null)}

export interface subscription_packagesGenqlSelection{
    currency?: boolean | number
    date_created?: boolean | number
    date_created_func?: datetime_functionsGenqlSelection
    date_updated?: boolean | number
    date_updated_func?: datetime_functionsGenqlSelection
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    duration?: boolean | number
    end_date?: boolean | number
    end_date_func?: datetime_functionsGenqlSelection
    features?: boolean | number
    features_func?: count_functionsGenqlSelection
    icon?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    id?: boolean | number
    is_active?: boolean | number
    is_popular?: boolean | number
    is_virtual?: boolean | number
    max_courses?: boolean | number
    max_storage?: boolean | number
    max_users?: boolean | number
    package_type?: boolean | number
    price?: boolean | number
    share_popular?: boolean | number
    short_description_ar?: boolean | number
    short_description_en?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    start_date_func?: datetime_functionsGenqlSelection
    status?: boolean | number
    supported_countries?: boolean | number
    supported_countries_func?: count_functionsGenqlSelection
    thumbnail_image?: (directus_filesGenqlSelection & { __args?: {filter?: (directus_files_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    title_ar?: boolean | number
    title_en?: boolean | number
    trial_days?: boolean | number
    user_created?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    user_updated?: (directus_usersGenqlSelection & { __args?: {filter?: (directus_users_filter | null), limit?: (Scalars['Int'] | null), offset?: (Scalars['Int'] | null), page?: (Scalars['Int'] | null), search?: (Scalars['String'] | null), sort?: ((Scalars['String'] | null)[] | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface subscription_packages_aggregatedGenqlSelection{
    avg?: subscription_packages_aggregated_fieldsGenqlSelection
    avgDistinct?: subscription_packages_aggregated_fieldsGenqlSelection
    count?: subscription_packages_aggregated_countGenqlSelection
    countAll?: boolean | number
    countDistinct?: subscription_packages_aggregated_countGenqlSelection
    group?: boolean | number
    max?: subscription_packages_aggregated_fieldsGenqlSelection
    min?: subscription_packages_aggregated_fieldsGenqlSelection
    sum?: subscription_packages_aggregated_fieldsGenqlSelection
    sumDistinct?: subscription_packages_aggregated_fieldsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface subscription_packages_aggregated_countGenqlSelection{
    currency?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    duration?: boolean | number
    end_date?: boolean | number
    features?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    is_popular?: boolean | number
    is_virtual?: boolean | number
    max_courses?: boolean | number
    max_storage?: boolean | number
    max_users?: boolean | number
    package_type?: boolean | number
    price?: boolean | number
    share_popular?: boolean | number
    short_description_ar?: boolean | number
    short_description_en?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    supported_countries?: boolean | number
    thumbnail_image?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    trial_days?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface subscription_packages_aggregated_fieldsGenqlSelection{
    display_order?: boolean | number
    duration?: boolean | number
    id?: boolean | number
    max_courses?: boolean | number
    max_storage?: boolean | number
    max_users?: boolean | number
    price?: boolean | number
    sort?: boolean | number
    trial_days?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface subscription_packages_filter {_and?: ((subscription_packages_filter | null)[] | null),_or?: ((subscription_packages_filter | null)[] | null),currency?: (string_filter_operators | null),date_created?: (date_filter_operators | null),date_created_func?: (datetime_function_filter_operators | null),date_updated?: (date_filter_operators | null),date_updated_func?: (datetime_function_filter_operators | null),description_ar?: (string_filter_operators | null),description_en?: (string_filter_operators | null),display_order?: (number_filter_operators | null),duration?: (number_filter_operators | null),end_date?: (date_filter_operators | null),end_date_func?: (datetime_function_filter_operators | null),features?: (string_filter_operators | null),features_func?: (count_function_filter_operators | null),icon?: (directus_files_filter | null),id?: (number_filter_operators | null),is_active?: (boolean_filter_operators | null),is_popular?: (boolean_filter_operators | null),is_virtual?: (boolean_filter_operators | null),max_courses?: (number_filter_operators | null),max_storage?: (big_int_filter_operators | null),max_users?: (number_filter_operators | null),package_type?: (string_filter_operators | null),price?: (number_filter_operators | null),share_popular?: (boolean_filter_operators | null),short_description_ar?: (string_filter_operators | null),short_description_en?: (string_filter_operators | null),sort?: (number_filter_operators | null),start_date?: (date_filter_operators | null),start_date_func?: (datetime_function_filter_operators | null),status?: (string_filter_operators | null),supported_countries?: (string_filter_operators | null),supported_countries_func?: (count_function_filter_operators | null),thumbnail_image?: (directus_files_filter | null),title_ar?: (string_filter_operators | null),title_en?: (string_filter_operators | null),trial_days?: (number_filter_operators | null),user_created?: (directus_users_filter | null),user_updated?: (directus_users_filter | null)}

export interface subscription_packages_mutatedGenqlSelection{
    data?: subscription_packagesGenqlSelection
    event?: boolean | number
    key?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface update_banners_input {banner_image?: (update_directus_files_input | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),display_order?: (Scalars['Int'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),link_url?: (Scalars['String'] | null),position?: (Scalars['String'] | null),size?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),target_blank?: (Scalars['Boolean'] | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null)}

export interface update_categories_input {course_count?: (Scalars['Int'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),icon?: (update_directus_files_input | null),id?: (Scalars['ID'] | null),name_ar?: (Scalars['String'] | null),name_en?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),status?: (Scalars['String'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null)}

export interface update_courses_bundles_courses_input {courses_bundles_id?: (update_courses_bundles_input | null),courses_id?: (update_courses_input | null),id?: (Scalars['ID'] | null)}

export interface update_courses_bundles_directus_users_input {courses_bundles_id?: (update_courses_bundles_input | null),directus_users_id?: (update_directus_users_input | null),id?: (Scalars['ID'] | null)}

export interface update_courses_bundles_input {bundle_courses?: ((update_courses_bundles_courses_input | null)[] | null),bundle_name?: (Scalars['String'] | null),bundle_users?: ((update_courses_bundles_directus_users_input | null)[] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),organization_id?: (update_organizations_input | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null)}

export interface update_courses_input {category_id?: (update_categories_input | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),duration?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),instructor_id?: (update_instructors_input | null),is_free?: (Scalars['Boolean'] | null),level?: (Scalars['String'] | null),price?: (Scalars['Float'] | null),rating?: (Scalars['Float'] | null),sort?: (Scalars['Int'] | null),status?: (Scalars['String'] | null),thumbnail_image?: (update_directus_files_input | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),total_students?: (Scalars['Int'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null)}

export interface update_directus_access_input {id?: (Scalars['ID'] | null),policy?: (update_directus_policies_input | null),role?: (update_directus_roles_input | null),sort?: (Scalars['Int'] | null),user?: (update_directus_users_input | null)}

export interface update_directus_files_input {charset?: (Scalars['String'] | null),created_on?: (Scalars['Date'] | null),description?: (Scalars['String'] | null),duration?: (Scalars['Int'] | null),embed?: (Scalars['String'] | null),filename_disk?: (Scalars['String'] | null),filename_download?: (Scalars['String'] | null),filesize?: (Scalars['GraphQLBigInt'] | null),focal_point_x?: (Scalars['Int'] | null),focal_point_y?: (Scalars['Int'] | null),folder?: (update_directus_folders_input | null),height?: (Scalars['Int'] | null),id?: (Scalars['ID'] | null),location?: (Scalars['String'] | null),metadata?: (Scalars['JSON'] | null),modified_by?: (update_directus_users_input | null),modified_on?: (Scalars['Date'] | null),storage?: (Scalars['String'] | null),tags?: (Scalars['JSON'] | null),title?: (Scalars['String'] | null),tus_data?: (Scalars['JSON'] | null),tus_id?: (Scalars['String'] | null),type?: (Scalars['String'] | null),uploaded_by?: (update_directus_users_input | null),uploaded_on?: (Scalars['Date'] | null),width?: (Scalars['Int'] | null)}

export interface update_directus_folders_input {id?: (Scalars['ID'] | null),name?: (Scalars['String'] | null),parent?: (update_directus_folders_input | null)}

export interface update_directus_permissions_input {action?: (Scalars['String'] | null),collection?: (Scalars['String'] | null),fields?: ((Scalars['String'] | null)[] | null),id?: (Scalars['ID'] | null),permissions?: (Scalars['JSON'] | null),policy?: (update_directus_policies_input | null),presets?: (Scalars['JSON'] | null),validation?: (Scalars['JSON'] | null)}

export interface update_directus_policies_input {admin_access?: (Scalars['Boolean'] | null),app_access?: (Scalars['Boolean'] | null),description?: (Scalars['String'] | null),
/** $t:field_options.directus_policies.enforce_tfa */
enforce_tfa?: (Scalars['Boolean'] | null),icon?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),ip_access?: ((Scalars['String'] | null)[] | null),name?: (Scalars['String'] | null),permissions?: ((update_directus_permissions_input | null)[] | null),roles?: ((update_directus_access_input | null)[] | null),users?: ((update_directus_access_input | null)[] | null)}

export interface update_directus_roles_input {children?: ((update_directus_roles_input | null)[] | null),description?: (Scalars['String'] | null),icon?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),name?: (Scalars['String'] | null),parent?: (update_directus_roles_input | null),policies?: ((update_directus_access_input | null)[] | null),users?: ((update_directus_users_input | null)[] | null)}

export interface update_directus_users_input {appearance?: (Scalars['String'] | null),auth_data?: (Scalars['JSON'] | null),avatar?: (update_directus_files_input | null),description?: (Scalars['String'] | null),email?: (Scalars['String'] | null),email_notifications?: (Scalars['Boolean'] | null),external_identifier?: (Scalars['String'] | null),first_name?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),language?: (Scalars['String'] | null),last_access?: (Scalars['Date'] | null),last_name?: (Scalars['String'] | null),last_page?: (Scalars['String'] | null),location?: (Scalars['String'] | null),password?: (Scalars['Hash'] | null),policies?: ((update_directus_access_input | null)[] | null),provider?: (Scalars['String'] | null),role?: (update_directus_roles_input | null),status?: (Scalars['String'] | null),tags?: (Scalars['JSON'] | null),tfa_secret?: (Scalars['Hash'] | null),theme_dark?: (Scalars['String'] | null),theme_dark_overrides?: (Scalars['JSON'] | null),theme_light?: (Scalars['String'] | null),theme_light_overrides?: (Scalars['JSON'] | null),title?: (Scalars['String'] | null),token?: (Scalars['Hash'] | null)}

export interface update_home_page_categories_input {categories_id?: (update_categories_input | null),home_page_id?: (update_home_page_input | null),id?: (Scalars['ID'] | null)}

export interface update_home_page_input {about_description_ar?: (Scalars['String'] | null),about_description_en?: (Scalars['String'] | null),about_image_one?: (update_directus_files_input | null),about_image_two?: (update_directus_files_input | null),about_title_ar?: (Scalars['String'] | null),about_title_en?: (Scalars['String'] | null),categories_title_ar?: (Scalars['String'] | null),categories_title_en?: (Scalars['String'] | null),hero_image?: (update_directus_files_input | null),hero_subtitle_ar?: (Scalars['String'] | null),hero_subtitle_en?: (Scalars['String'] | null),hero_title_ar?: (Scalars['String'] | null),hero_title_en?: (Scalars['String'] | null),home_categories?: ((update_home_page_categories_input | null)[] | null),id?: (Scalars['ID'] | null)}

export interface update_instructors_input {bio_ar?: (Scalars['String'] | null),bio_en?: (Scalars['String'] | null),created_at?: (Scalars['Date'] | null),email?: (Scalars['String'] | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),name_ar?: (Scalars['String'] | null),name_en?: (Scalars['String'] | null),phone?: (Scalars['String'] | null),profile_img?: (update_directus_files_input | null),rating?: (Scalars['Float'] | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),total_courses?: (Scalars['Int'] | null),total_students?: (Scalars['Int'] | null),updated_at?: (Scalars['Date'] | null)}

export interface update_metrics_input {id?: (Scalars['ID'] | null),metrics?: (Scalars['JSON'] | null)}

export interface update_organizations_input {arabic_days_count?: (Scalars['Int'] | null),contact_email?: (Scalars['String'] | null),contact_phone?: (Scalars['String'] | null),currency?: (Scalars['String'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),end_date?: (Scalars['Date'] | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),logo?: (update_directus_files_input | null),name_ar?: (Scalars['String'] | null),name_en?: (Scalars['String'] | null),price?: (Scalars['Float'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),student_count?: (Scalars['Int'] | null),subscription_type?: (Scalars['String'] | null),supported_countries?: (Scalars['JSON'] | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null),verified_status?: (Scalars['String'] | null),virtual_subscription?: (Scalars['Boolean'] | null)}

export interface update_subscription_packages_input {currency?: (Scalars['String'] | null),date_created?: (Scalars['Date'] | null),date_updated?: (Scalars['Date'] | null),description_ar?: (Scalars['String'] | null),description_en?: (Scalars['String'] | null),display_order?: (Scalars['Int'] | null),duration?: (Scalars['Int'] | null),end_date?: (Scalars['Date'] | null),features?: (Scalars['JSON'] | null),icon?: (update_directus_files_input | null),id?: (Scalars['ID'] | null),is_active?: (Scalars['Boolean'] | null),is_popular?: (Scalars['Boolean'] | null),is_virtual?: (Scalars['Boolean'] | null),max_courses?: (Scalars['Int'] | null),max_storage?: (Scalars['GraphQLBigInt'] | null),max_users?: (Scalars['Int'] | null),package_type?: (Scalars['String'] | null),price?: (Scalars['Float'] | null),share_popular?: (Scalars['Boolean'] | null),short_description_ar?: (Scalars['String'] | null),short_description_en?: (Scalars['String'] | null),sort?: (Scalars['Int'] | null),start_date?: (Scalars['Date'] | null),status?: (Scalars['String'] | null),supported_countries?: (Scalars['JSON'] | null),thumbnail_image?: (update_directus_files_input | null),title_ar?: (Scalars['String'] | null),title_en?: (Scalars['String'] | null),trial_days?: (Scalars['Int'] | null),user_created?: (update_directus_users_input | null),user_updated?: (update_directus_users_input | null)}

export interface version_bannersGenqlSelection{
    banner_image?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    link_url?: boolean | number
    position?: boolean | number
    size?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    target_blank?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_categoriesGenqlSelection{
    course_count?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_coursesGenqlSelection{
    category_id?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    duration?: boolean | number
    id?: boolean | number
    instructor_id?: boolean | number
    is_free?: boolean | number
    level?: boolean | number
    price?: boolean | number
    rating?: boolean | number
    sort?: boolean | number
    status?: boolean | number
    thumbnail_image?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    total_students?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_courses_bundlesGenqlSelection{
    bundle_courses?: boolean | number
    bundle_name?: boolean | number
    bundle_users?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    organization_id?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_courses_bundles_coursesGenqlSelection{
    courses_bundles_id?: boolean | number
    courses_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_courses_bundles_directus_usersGenqlSelection{
    courses_bundles_id?: boolean | number
    directus_users_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_home_pageGenqlSelection{
    about_description_ar?: boolean | number
    about_description_en?: boolean | number
    about_image_one?: boolean | number
    about_image_two?: boolean | number
    about_title_ar?: boolean | number
    about_title_en?: boolean | number
    categories_title_ar?: boolean | number
    categories_title_en?: boolean | number
    hero_image?: boolean | number
    hero_subtitle_ar?: boolean | number
    hero_subtitle_en?: boolean | number
    hero_title_ar?: boolean | number
    hero_title_en?: boolean | number
    home_categories?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_home_page_categoriesGenqlSelection{
    categories_id?: boolean | number
    home_page_id?: boolean | number
    id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_instructorsGenqlSelection{
    bio_ar?: boolean | number
    bio_en?: boolean | number
    created_at?: boolean | number
    email?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    phone?: boolean | number
    profile_img?: boolean | number
    rating?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    total_courses?: boolean | number
    total_students?: boolean | number
    updated_at?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_metricsGenqlSelection{
    id?: boolean | number
    metrics?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_organizationsGenqlSelection{
    arabic_days_count?: boolean | number
    contact_email?: boolean | number
    contact_phone?: boolean | number
    currency?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    end_date?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    logo?: boolean | number
    name_ar?: boolean | number
    name_en?: boolean | number
    price?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    student_count?: boolean | number
    subscription_type?: boolean | number
    supported_countries?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    verified_status?: boolean | number
    virtual_subscription?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface version_subscription_packagesGenqlSelection{
    currency?: boolean | number
    date_created?: boolean | number
    date_updated?: boolean | number
    description_ar?: boolean | number
    description_en?: boolean | number
    display_order?: boolean | number
    duration?: boolean | number
    end_date?: boolean | number
    features?: boolean | number
    icon?: boolean | number
    id?: boolean | number
    is_active?: boolean | number
    is_popular?: boolean | number
    is_virtual?: boolean | number
    max_courses?: boolean | number
    max_storage?: boolean | number
    max_users?: boolean | number
    package_type?: boolean | number
    price?: boolean | number
    share_popular?: boolean | number
    short_description_ar?: boolean | number
    short_description_en?: boolean | number
    sort?: boolean | number
    start_date?: boolean | number
    status?: boolean | number
    supported_countries?: boolean | number
    thumbnail_image?: boolean | number
    title_ar?: boolean | number
    title_en?: boolean | number
    trial_days?: boolean | number
    user_created?: boolean | number
    user_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}


    const Mutation_possibleTypes: string[] = ['Mutation']
    export const isMutation = (obj?: { __typename?: any } | null): obj is Mutation => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isMutation"')
      return Mutation_possibleTypes.includes(obj.__typename)
    }
    


    const Query_possibleTypes: string[] = ['Query']
    export const isQuery = (obj?: { __typename?: any } | null): obj is Query => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isQuery"')
      return Query_possibleTypes.includes(obj.__typename)
    }
    


    const Subscription_possibleTypes: string[] = ['Subscription']
    export const isSubscription = (obj?: { __typename?: any } | null): obj is Subscription => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isSubscription"')
      return Subscription_possibleTypes.includes(obj.__typename)
    }
    


    const banners_possibleTypes: string[] = ['banners']
    export const isbanners = (obj?: { __typename?: any } | null): obj is banners => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isbanners"')
      return banners_possibleTypes.includes(obj.__typename)
    }
    


    const banners_aggregated_possibleTypes: string[] = ['banners_aggregated']
    export const isbanners_aggregated = (obj?: { __typename?: any } | null): obj is banners_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isbanners_aggregated"')
      return banners_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const banners_aggregated_count_possibleTypes: string[] = ['banners_aggregated_count']
    export const isbanners_aggregated_count = (obj?: { __typename?: any } | null): obj is banners_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isbanners_aggregated_count"')
      return banners_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const banners_aggregated_fields_possibleTypes: string[] = ['banners_aggregated_fields']
    export const isbanners_aggregated_fields = (obj?: { __typename?: any } | null): obj is banners_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isbanners_aggregated_fields"')
      return banners_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const banners_mutated_possibleTypes: string[] = ['banners_mutated']
    export const isbanners_mutated = (obj?: { __typename?: any } | null): obj is banners_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isbanners_mutated"')
      return banners_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const categories_possibleTypes: string[] = ['categories']
    export const iscategories = (obj?: { __typename?: any } | null): obj is categories => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscategories"')
      return categories_possibleTypes.includes(obj.__typename)
    }
    


    const categories_aggregated_possibleTypes: string[] = ['categories_aggregated']
    export const iscategories_aggregated = (obj?: { __typename?: any } | null): obj is categories_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscategories_aggregated"')
      return categories_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const categories_aggregated_count_possibleTypes: string[] = ['categories_aggregated_count']
    export const iscategories_aggregated_count = (obj?: { __typename?: any } | null): obj is categories_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscategories_aggregated_count"')
      return categories_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const categories_aggregated_fields_possibleTypes: string[] = ['categories_aggregated_fields']
    export const iscategories_aggregated_fields = (obj?: { __typename?: any } | null): obj is categories_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscategories_aggregated_fields"')
      return categories_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const categories_mutated_possibleTypes: string[] = ['categories_mutated']
    export const iscategories_mutated = (obj?: { __typename?: any } | null): obj is categories_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscategories_mutated"')
      return categories_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const count_functions_possibleTypes: string[] = ['count_functions']
    export const iscount_functions = (obj?: { __typename?: any } | null): obj is count_functions => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscount_functions"')
      return count_functions_possibleTypes.includes(obj.__typename)
    }
    


    const courses_possibleTypes: string[] = ['courses']
    export const iscourses = (obj?: { __typename?: any } | null): obj is courses => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses"')
      return courses_possibleTypes.includes(obj.__typename)
    }
    


    const courses_aggregated_possibleTypes: string[] = ['courses_aggregated']
    export const iscourses_aggregated = (obj?: { __typename?: any } | null): obj is courses_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_aggregated"')
      return courses_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_aggregated_count_possibleTypes: string[] = ['courses_aggregated_count']
    export const iscourses_aggregated_count = (obj?: { __typename?: any } | null): obj is courses_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_aggregated_count"')
      return courses_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const courses_aggregated_fields_possibleTypes: string[] = ['courses_aggregated_fields']
    export const iscourses_aggregated_fields = (obj?: { __typename?: any } | null): obj is courses_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_aggregated_fields"')
      return courses_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_possibleTypes: string[] = ['courses_bundles']
    export const iscourses_bundles = (obj?: { __typename?: any } | null): obj is courses_bundles => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles"')
      return courses_bundles_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_aggregated_possibleTypes: string[] = ['courses_bundles_aggregated']
    export const iscourses_bundles_aggregated = (obj?: { __typename?: any } | null): obj is courses_bundles_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_aggregated"')
      return courses_bundles_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_aggregated_count_possibleTypes: string[] = ['courses_bundles_aggregated_count']
    export const iscourses_bundles_aggregated_count = (obj?: { __typename?: any } | null): obj is courses_bundles_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_aggregated_count"')
      return courses_bundles_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_aggregated_fields_possibleTypes: string[] = ['courses_bundles_aggregated_fields']
    export const iscourses_bundles_aggregated_fields = (obj?: { __typename?: any } | null): obj is courses_bundles_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_aggregated_fields"')
      return courses_bundles_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_courses_possibleTypes: string[] = ['courses_bundles_courses']
    export const iscourses_bundles_courses = (obj?: { __typename?: any } | null): obj is courses_bundles_courses => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_courses"')
      return courses_bundles_courses_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_courses_aggregated_possibleTypes: string[] = ['courses_bundles_courses_aggregated']
    export const iscourses_bundles_courses_aggregated = (obj?: { __typename?: any } | null): obj is courses_bundles_courses_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_courses_aggregated"')
      return courses_bundles_courses_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_courses_aggregated_count_possibleTypes: string[] = ['courses_bundles_courses_aggregated_count']
    export const iscourses_bundles_courses_aggregated_count = (obj?: { __typename?: any } | null): obj is courses_bundles_courses_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_courses_aggregated_count"')
      return courses_bundles_courses_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_courses_aggregated_fields_possibleTypes: string[] = ['courses_bundles_courses_aggregated_fields']
    export const iscourses_bundles_courses_aggregated_fields = (obj?: { __typename?: any } | null): obj is courses_bundles_courses_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_courses_aggregated_fields"')
      return courses_bundles_courses_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_courses_mutated_possibleTypes: string[] = ['courses_bundles_courses_mutated']
    export const iscourses_bundles_courses_mutated = (obj?: { __typename?: any } | null): obj is courses_bundles_courses_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_courses_mutated"')
      return courses_bundles_courses_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_directus_users_possibleTypes: string[] = ['courses_bundles_directus_users']
    export const iscourses_bundles_directus_users = (obj?: { __typename?: any } | null): obj is courses_bundles_directus_users => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_directus_users"')
      return courses_bundles_directus_users_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_directus_users_aggregated_possibleTypes: string[] = ['courses_bundles_directus_users_aggregated']
    export const iscourses_bundles_directus_users_aggregated = (obj?: { __typename?: any } | null): obj is courses_bundles_directus_users_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_directus_users_aggregated"')
      return courses_bundles_directus_users_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_directus_users_aggregated_count_possibleTypes: string[] = ['courses_bundles_directus_users_aggregated_count']
    export const iscourses_bundles_directus_users_aggregated_count = (obj?: { __typename?: any } | null): obj is courses_bundles_directus_users_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_directus_users_aggregated_count"')
      return courses_bundles_directus_users_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_directus_users_aggregated_fields_possibleTypes: string[] = ['courses_bundles_directus_users_aggregated_fields']
    export const iscourses_bundles_directus_users_aggregated_fields = (obj?: { __typename?: any } | null): obj is courses_bundles_directus_users_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_directus_users_aggregated_fields"')
      return courses_bundles_directus_users_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_directus_users_mutated_possibleTypes: string[] = ['courses_bundles_directus_users_mutated']
    export const iscourses_bundles_directus_users_mutated = (obj?: { __typename?: any } | null): obj is courses_bundles_directus_users_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_directus_users_mutated"')
      return courses_bundles_directus_users_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_bundles_mutated_possibleTypes: string[] = ['courses_bundles_mutated']
    export const iscourses_bundles_mutated = (obj?: { __typename?: any } | null): obj is courses_bundles_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_bundles_mutated"')
      return courses_bundles_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const courses_mutated_possibleTypes: string[] = ['courses_mutated']
    export const iscourses_mutated = (obj?: { __typename?: any } | null): obj is courses_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "iscourses_mutated"')
      return courses_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const datetime_functions_possibleTypes: string[] = ['datetime_functions']
    export const isdatetime_functions = (obj?: { __typename?: any } | null): obj is datetime_functions => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdatetime_functions"')
      return datetime_functions_possibleTypes.includes(obj.__typename)
    }
    


    const delete_many_possibleTypes: string[] = ['delete_many']
    export const isdelete_many = (obj?: { __typename?: any } | null): obj is delete_many => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdelete_many"')
      return delete_many_possibleTypes.includes(obj.__typename)
    }
    


    const delete_one_possibleTypes: string[] = ['delete_one']
    export const isdelete_one = (obj?: { __typename?: any } | null): obj is delete_one => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdelete_one"')
      return delete_one_possibleTypes.includes(obj.__typename)
    }
    


    const directus_access_possibleTypes: string[] = ['directus_access']
    export const isdirectus_access = (obj?: { __typename?: any } | null): obj is directus_access => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_access"')
      return directus_access_possibleTypes.includes(obj.__typename)
    }
    


    const directus_access_mutated_possibleTypes: string[] = ['directus_access_mutated']
    export const isdirectus_access_mutated = (obj?: { __typename?: any } | null): obj is directus_access_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_access_mutated"')
      return directus_access_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_activity_possibleTypes: string[] = ['directus_activity']
    export const isdirectus_activity = (obj?: { __typename?: any } | null): obj is directus_activity => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_activity"')
      return directus_activity_possibleTypes.includes(obj.__typename)
    }
    


    const directus_activity_mutated_possibleTypes: string[] = ['directus_activity_mutated']
    export const isdirectus_activity_mutated = (obj?: { __typename?: any } | null): obj is directus_activity_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_activity_mutated"')
      return directus_activity_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_comments_possibleTypes: string[] = ['directus_comments']
    export const isdirectus_comments = (obj?: { __typename?: any } | null): obj is directus_comments => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_comments"')
      return directus_comments_possibleTypes.includes(obj.__typename)
    }
    


    const directus_comments_mutated_possibleTypes: string[] = ['directus_comments_mutated']
    export const isdirectus_comments_mutated = (obj?: { __typename?: any } | null): obj is directus_comments_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_comments_mutated"')
      return directus_comments_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_dashboards_possibleTypes: string[] = ['directus_dashboards']
    export const isdirectus_dashboards = (obj?: { __typename?: any } | null): obj is directus_dashboards => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_dashboards"')
      return directus_dashboards_possibleTypes.includes(obj.__typename)
    }
    


    const directus_dashboards_mutated_possibleTypes: string[] = ['directus_dashboards_mutated']
    export const isdirectus_dashboards_mutated = (obj?: { __typename?: any } | null): obj is directus_dashboards_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_dashboards_mutated"')
      return directus_dashboards_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_files_possibleTypes: string[] = ['directus_files']
    export const isdirectus_files = (obj?: { __typename?: any } | null): obj is directus_files => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_files"')
      return directus_files_possibleTypes.includes(obj.__typename)
    }
    


    const directus_files_mutated_possibleTypes: string[] = ['directus_files_mutated']
    export const isdirectus_files_mutated = (obj?: { __typename?: any } | null): obj is directus_files_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_files_mutated"')
      return directus_files_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_flows_possibleTypes: string[] = ['directus_flows']
    export const isdirectus_flows = (obj?: { __typename?: any } | null): obj is directus_flows => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_flows"')
      return directus_flows_possibleTypes.includes(obj.__typename)
    }
    


    const directus_flows_mutated_possibleTypes: string[] = ['directus_flows_mutated']
    export const isdirectus_flows_mutated = (obj?: { __typename?: any } | null): obj is directus_flows_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_flows_mutated"')
      return directus_flows_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_folders_possibleTypes: string[] = ['directus_folders']
    export const isdirectus_folders = (obj?: { __typename?: any } | null): obj is directus_folders => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_folders"')
      return directus_folders_possibleTypes.includes(obj.__typename)
    }
    


    const directus_folders_mutated_possibleTypes: string[] = ['directus_folders_mutated']
    export const isdirectus_folders_mutated = (obj?: { __typename?: any } | null): obj is directus_folders_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_folders_mutated"')
      return directus_folders_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_notifications_possibleTypes: string[] = ['directus_notifications']
    export const isdirectus_notifications = (obj?: { __typename?: any } | null): obj is directus_notifications => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_notifications"')
      return directus_notifications_possibleTypes.includes(obj.__typename)
    }
    


    const directus_notifications_mutated_possibleTypes: string[] = ['directus_notifications_mutated']
    export const isdirectus_notifications_mutated = (obj?: { __typename?: any } | null): obj is directus_notifications_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_notifications_mutated"')
      return directus_notifications_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_operations_possibleTypes: string[] = ['directus_operations']
    export const isdirectus_operations = (obj?: { __typename?: any } | null): obj is directus_operations => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_operations"')
      return directus_operations_possibleTypes.includes(obj.__typename)
    }
    


    const directus_operations_mutated_possibleTypes: string[] = ['directus_operations_mutated']
    export const isdirectus_operations_mutated = (obj?: { __typename?: any } | null): obj is directus_operations_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_operations_mutated"')
      return directus_operations_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_panels_possibleTypes: string[] = ['directus_panels']
    export const isdirectus_panels = (obj?: { __typename?: any } | null): obj is directus_panels => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_panels"')
      return directus_panels_possibleTypes.includes(obj.__typename)
    }
    


    const directus_panels_mutated_possibleTypes: string[] = ['directus_panels_mutated']
    export const isdirectus_panels_mutated = (obj?: { __typename?: any } | null): obj is directus_panels_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_panels_mutated"')
      return directus_panels_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_permissions_possibleTypes: string[] = ['directus_permissions']
    export const isdirectus_permissions = (obj?: { __typename?: any } | null): obj is directus_permissions => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_permissions"')
      return directus_permissions_possibleTypes.includes(obj.__typename)
    }
    


    const directus_permissions_mutated_possibleTypes: string[] = ['directus_permissions_mutated']
    export const isdirectus_permissions_mutated = (obj?: { __typename?: any } | null): obj is directus_permissions_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_permissions_mutated"')
      return directus_permissions_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_policies_possibleTypes: string[] = ['directus_policies']
    export const isdirectus_policies = (obj?: { __typename?: any } | null): obj is directus_policies => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_policies"')
      return directus_policies_possibleTypes.includes(obj.__typename)
    }
    


    const directus_policies_mutated_possibleTypes: string[] = ['directus_policies_mutated']
    export const isdirectus_policies_mutated = (obj?: { __typename?: any } | null): obj is directus_policies_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_policies_mutated"')
      return directus_policies_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_presets_possibleTypes: string[] = ['directus_presets']
    export const isdirectus_presets = (obj?: { __typename?: any } | null): obj is directus_presets => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_presets"')
      return directus_presets_possibleTypes.includes(obj.__typename)
    }
    


    const directus_presets_mutated_possibleTypes: string[] = ['directus_presets_mutated']
    export const isdirectus_presets_mutated = (obj?: { __typename?: any } | null): obj is directus_presets_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_presets_mutated"')
      return directus_presets_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_revisions_possibleTypes: string[] = ['directus_revisions']
    export const isdirectus_revisions = (obj?: { __typename?: any } | null): obj is directus_revisions => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_revisions"')
      return directus_revisions_possibleTypes.includes(obj.__typename)
    }
    


    const directus_revisions_mutated_possibleTypes: string[] = ['directus_revisions_mutated']
    export const isdirectus_revisions_mutated = (obj?: { __typename?: any } | null): obj is directus_revisions_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_revisions_mutated"')
      return directus_revisions_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_roles_possibleTypes: string[] = ['directus_roles']
    export const isdirectus_roles = (obj?: { __typename?: any } | null): obj is directus_roles => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_roles"')
      return directus_roles_possibleTypes.includes(obj.__typename)
    }
    


    const directus_roles_mutated_possibleTypes: string[] = ['directus_roles_mutated']
    export const isdirectus_roles_mutated = (obj?: { __typename?: any } | null): obj is directus_roles_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_roles_mutated"')
      return directus_roles_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_settings_possibleTypes: string[] = ['directus_settings']
    export const isdirectus_settings = (obj?: { __typename?: any } | null): obj is directus_settings => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_settings"')
      return directus_settings_possibleTypes.includes(obj.__typename)
    }
    


    const directus_settings_mutated_possibleTypes: string[] = ['directus_settings_mutated']
    export const isdirectus_settings_mutated = (obj?: { __typename?: any } | null): obj is directus_settings_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_settings_mutated"')
      return directus_settings_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_shares_possibleTypes: string[] = ['directus_shares']
    export const isdirectus_shares = (obj?: { __typename?: any } | null): obj is directus_shares => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_shares"')
      return directus_shares_possibleTypes.includes(obj.__typename)
    }
    


    const directus_shares_mutated_possibleTypes: string[] = ['directus_shares_mutated']
    export const isdirectus_shares_mutated = (obj?: { __typename?: any } | null): obj is directus_shares_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_shares_mutated"')
      return directus_shares_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_translations_possibleTypes: string[] = ['directus_translations']
    export const isdirectus_translations = (obj?: { __typename?: any } | null): obj is directus_translations => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_translations"')
      return directus_translations_possibleTypes.includes(obj.__typename)
    }
    


    const directus_translations_mutated_possibleTypes: string[] = ['directus_translations_mutated']
    export const isdirectus_translations_mutated = (obj?: { __typename?: any } | null): obj is directus_translations_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_translations_mutated"')
      return directus_translations_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_users_possibleTypes: string[] = ['directus_users']
    export const isdirectus_users = (obj?: { __typename?: any } | null): obj is directus_users => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_users"')
      return directus_users_possibleTypes.includes(obj.__typename)
    }
    


    const directus_users_mutated_possibleTypes: string[] = ['directus_users_mutated']
    export const isdirectus_users_mutated = (obj?: { __typename?: any } | null): obj is directus_users_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_users_mutated"')
      return directus_users_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_versions_possibleTypes: string[] = ['directus_versions']
    export const isdirectus_versions = (obj?: { __typename?: any } | null): obj is directus_versions => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_versions"')
      return directus_versions_possibleTypes.includes(obj.__typename)
    }
    


    const directus_versions_mutated_possibleTypes: string[] = ['directus_versions_mutated']
    export const isdirectus_versions_mutated = (obj?: { __typename?: any } | null): obj is directus_versions_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_versions_mutated"')
      return directus_versions_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const directus_webhooks_possibleTypes: string[] = ['directus_webhooks']
    export const isdirectus_webhooks = (obj?: { __typename?: any } | null): obj is directus_webhooks => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_webhooks"')
      return directus_webhooks_possibleTypes.includes(obj.__typename)
    }
    


    const directus_webhooks_mutated_possibleTypes: string[] = ['directus_webhooks_mutated']
    export const isdirectus_webhooks_mutated = (obj?: { __typename?: any } | null): obj is directus_webhooks_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isdirectus_webhooks_mutated"')
      return directus_webhooks_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_possibleTypes: string[] = ['home_page']
    export const ishome_page = (obj?: { __typename?: any } | null): obj is home_page => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page"')
      return home_page_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_categories_possibleTypes: string[] = ['home_page_categories']
    export const ishome_page_categories = (obj?: { __typename?: any } | null): obj is home_page_categories => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_categories"')
      return home_page_categories_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_categories_aggregated_possibleTypes: string[] = ['home_page_categories_aggregated']
    export const ishome_page_categories_aggregated = (obj?: { __typename?: any } | null): obj is home_page_categories_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_categories_aggregated"')
      return home_page_categories_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_categories_aggregated_count_possibleTypes: string[] = ['home_page_categories_aggregated_count']
    export const ishome_page_categories_aggregated_count = (obj?: { __typename?: any } | null): obj is home_page_categories_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_categories_aggregated_count"')
      return home_page_categories_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_categories_aggregated_fields_possibleTypes: string[] = ['home_page_categories_aggregated_fields']
    export const ishome_page_categories_aggregated_fields = (obj?: { __typename?: any } | null): obj is home_page_categories_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_categories_aggregated_fields"')
      return home_page_categories_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_categories_mutated_possibleTypes: string[] = ['home_page_categories_mutated']
    export const ishome_page_categories_mutated = (obj?: { __typename?: any } | null): obj is home_page_categories_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_categories_mutated"')
      return home_page_categories_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const home_page_mutated_possibleTypes: string[] = ['home_page_mutated']
    export const ishome_page_mutated = (obj?: { __typename?: any } | null): obj is home_page_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ishome_page_mutated"')
      return home_page_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const instructors_possibleTypes: string[] = ['instructors']
    export const isinstructors = (obj?: { __typename?: any } | null): obj is instructors => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isinstructors"')
      return instructors_possibleTypes.includes(obj.__typename)
    }
    


    const instructors_aggregated_possibleTypes: string[] = ['instructors_aggregated']
    export const isinstructors_aggregated = (obj?: { __typename?: any } | null): obj is instructors_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isinstructors_aggregated"')
      return instructors_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const instructors_aggregated_count_possibleTypes: string[] = ['instructors_aggregated_count']
    export const isinstructors_aggregated_count = (obj?: { __typename?: any } | null): obj is instructors_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isinstructors_aggregated_count"')
      return instructors_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const instructors_aggregated_fields_possibleTypes: string[] = ['instructors_aggregated_fields']
    export const isinstructors_aggregated_fields = (obj?: { __typename?: any } | null): obj is instructors_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isinstructors_aggregated_fields"')
      return instructors_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const instructors_mutated_possibleTypes: string[] = ['instructors_mutated']
    export const isinstructors_mutated = (obj?: { __typename?: any } | null): obj is instructors_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isinstructors_mutated"')
      return instructors_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const metrics_possibleTypes: string[] = ['metrics']
    export const ismetrics = (obj?: { __typename?: any } | null): obj is metrics => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ismetrics"')
      return metrics_possibleTypes.includes(obj.__typename)
    }
    


    const metrics_mutated_possibleTypes: string[] = ['metrics_mutated']
    export const ismetrics_mutated = (obj?: { __typename?: any } | null): obj is metrics_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "ismetrics_mutated"')
      return metrics_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const organizations_possibleTypes: string[] = ['organizations']
    export const isorganizations = (obj?: { __typename?: any } | null): obj is organizations => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isorganizations"')
      return organizations_possibleTypes.includes(obj.__typename)
    }
    


    const organizations_aggregated_possibleTypes: string[] = ['organizations_aggregated']
    export const isorganizations_aggregated = (obj?: { __typename?: any } | null): obj is organizations_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isorganizations_aggregated"')
      return organizations_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const organizations_aggregated_count_possibleTypes: string[] = ['organizations_aggregated_count']
    export const isorganizations_aggregated_count = (obj?: { __typename?: any } | null): obj is organizations_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isorganizations_aggregated_count"')
      return organizations_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const organizations_aggregated_fields_possibleTypes: string[] = ['organizations_aggregated_fields']
    export const isorganizations_aggregated_fields = (obj?: { __typename?: any } | null): obj is organizations_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isorganizations_aggregated_fields"')
      return organizations_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const organizations_mutated_possibleTypes: string[] = ['organizations_mutated']
    export const isorganizations_mutated = (obj?: { __typename?: any } | null): obj is organizations_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isorganizations_mutated"')
      return organizations_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const subscription_packages_possibleTypes: string[] = ['subscription_packages']
    export const issubscription_packages = (obj?: { __typename?: any } | null): obj is subscription_packages => {
      if (!obj?.__typename) throw new Error('__typename is missing in "issubscription_packages"')
      return subscription_packages_possibleTypes.includes(obj.__typename)
    }
    


    const subscription_packages_aggregated_possibleTypes: string[] = ['subscription_packages_aggregated']
    export const issubscription_packages_aggregated = (obj?: { __typename?: any } | null): obj is subscription_packages_aggregated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "issubscription_packages_aggregated"')
      return subscription_packages_aggregated_possibleTypes.includes(obj.__typename)
    }
    


    const subscription_packages_aggregated_count_possibleTypes: string[] = ['subscription_packages_aggregated_count']
    export const issubscription_packages_aggregated_count = (obj?: { __typename?: any } | null): obj is subscription_packages_aggregated_count => {
      if (!obj?.__typename) throw new Error('__typename is missing in "issubscription_packages_aggregated_count"')
      return subscription_packages_aggregated_count_possibleTypes.includes(obj.__typename)
    }
    


    const subscription_packages_aggregated_fields_possibleTypes: string[] = ['subscription_packages_aggregated_fields']
    export const issubscription_packages_aggregated_fields = (obj?: { __typename?: any } | null): obj is subscription_packages_aggregated_fields => {
      if (!obj?.__typename) throw new Error('__typename is missing in "issubscription_packages_aggregated_fields"')
      return subscription_packages_aggregated_fields_possibleTypes.includes(obj.__typename)
    }
    


    const subscription_packages_mutated_possibleTypes: string[] = ['subscription_packages_mutated']
    export const issubscription_packages_mutated = (obj?: { __typename?: any } | null): obj is subscription_packages_mutated => {
      if (!obj?.__typename) throw new Error('__typename is missing in "issubscription_packages_mutated"')
      return subscription_packages_mutated_possibleTypes.includes(obj.__typename)
    }
    


    const version_banners_possibleTypes: string[] = ['version_banners']
    export const isversion_banners = (obj?: { __typename?: any } | null): obj is version_banners => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_banners"')
      return version_banners_possibleTypes.includes(obj.__typename)
    }
    


    const version_categories_possibleTypes: string[] = ['version_categories']
    export const isversion_categories = (obj?: { __typename?: any } | null): obj is version_categories => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_categories"')
      return version_categories_possibleTypes.includes(obj.__typename)
    }
    


    const version_courses_possibleTypes: string[] = ['version_courses']
    export const isversion_courses = (obj?: { __typename?: any } | null): obj is version_courses => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_courses"')
      return version_courses_possibleTypes.includes(obj.__typename)
    }
    


    const version_courses_bundles_possibleTypes: string[] = ['version_courses_bundles']
    export const isversion_courses_bundles = (obj?: { __typename?: any } | null): obj is version_courses_bundles => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_courses_bundles"')
      return version_courses_bundles_possibleTypes.includes(obj.__typename)
    }
    


    const version_courses_bundles_courses_possibleTypes: string[] = ['version_courses_bundles_courses']
    export const isversion_courses_bundles_courses = (obj?: { __typename?: any } | null): obj is version_courses_bundles_courses => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_courses_bundles_courses"')
      return version_courses_bundles_courses_possibleTypes.includes(obj.__typename)
    }
    


    const version_courses_bundles_directus_users_possibleTypes: string[] = ['version_courses_bundles_directus_users']
    export const isversion_courses_bundles_directus_users = (obj?: { __typename?: any } | null): obj is version_courses_bundles_directus_users => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_courses_bundles_directus_users"')
      return version_courses_bundles_directus_users_possibleTypes.includes(obj.__typename)
    }
    


    const version_home_page_possibleTypes: string[] = ['version_home_page']
    export const isversion_home_page = (obj?: { __typename?: any } | null): obj is version_home_page => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_home_page"')
      return version_home_page_possibleTypes.includes(obj.__typename)
    }
    


    const version_home_page_categories_possibleTypes: string[] = ['version_home_page_categories']
    export const isversion_home_page_categories = (obj?: { __typename?: any } | null): obj is version_home_page_categories => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_home_page_categories"')
      return version_home_page_categories_possibleTypes.includes(obj.__typename)
    }
    


    const version_instructors_possibleTypes: string[] = ['version_instructors']
    export const isversion_instructors = (obj?: { __typename?: any } | null): obj is version_instructors => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_instructors"')
      return version_instructors_possibleTypes.includes(obj.__typename)
    }
    


    const version_metrics_possibleTypes: string[] = ['version_metrics']
    export const isversion_metrics = (obj?: { __typename?: any } | null): obj is version_metrics => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_metrics"')
      return version_metrics_possibleTypes.includes(obj.__typename)
    }
    


    const version_organizations_possibleTypes: string[] = ['version_organizations']
    export const isversion_organizations = (obj?: { __typename?: any } | null): obj is version_organizations => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_organizations"')
      return version_organizations_possibleTypes.includes(obj.__typename)
    }
    


    const version_subscription_packages_possibleTypes: string[] = ['version_subscription_packages']
    export const isversion_subscription_packages = (obj?: { __typename?: any } | null): obj is version_subscription_packages => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isversion_subscription_packages"')
      return version_subscription_packages_possibleTypes.includes(obj.__typename)
    }
    

export const enumEventEnum = {
   create: 'create' as const,
   delete: 'delete' as const,
   update: 'update' as const
}
