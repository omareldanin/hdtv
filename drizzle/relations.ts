import { relations } from "drizzle-orm/relations";
import { directusFolders, directusRoles, directusUsers, directusFlows, directusFiles, directusCollections, directusOperations, directusNotifications, directusShares, directusVersions, directusRevisions, directusSessions, directusWebhooks, directusSettings, directusAccess, directusPolicies, directusPermissions, directusDashboards, directusPanels, directusPresets, directusComments, categories, homePage, homePageCategories, subscriptionPackages, instructors, courses, organizations, banners, coursesBundlesCourses, coursesBundles, coursesBundlesDirectusUsers } from "./schema";

export const directusFoldersRelations = relations(directusFolders, ({one, many}) => ({
	directusFolder: one(directusFolders, {
		fields: [directusFolders.parent],
		references: [directusFolders.id],
		relationName: "directusFolders_parent_directusFolders_id"
	}),
	directusFolders: many(directusFolders, {
		relationName: "directusFolders_parent_directusFolders_id"
	}),
	directusFiles: many(directusFiles),
	directusSettings: many(directusSettings),
}));

export const directusRolesRelations = relations(directusRoles, ({one, many}) => ({
	directusRole: one(directusRoles, {
		fields: [directusRoles.parent],
		references: [directusRoles.id],
		relationName: "directusRoles_parent_directusRoles_id"
	}),
	directusRoles: many(directusRoles, {
		relationName: "directusRoles_parent_directusRoles_id"
	}),
	directusUsers: many(directusUsers),
	directusShares: many(directusShares),
	directusSettings: many(directusSettings),
	directusAccesses: many(directusAccess),
	directusPresets: many(directusPresets),
}));

export const directusUsersRelations = relations(directusUsers, ({one, many}) => ({
	directusRole: one(directusRoles, {
		fields: [directusUsers.role],
		references: [directusRoles.id]
	}),
	directusFlows: many(directusFlows),
	directusFiles_uploadedBy: many(directusFiles, {
		relationName: "directusFiles_uploadedBy_directusUsers_id"
	}),
	directusFiles_modifiedBy: many(directusFiles, {
		relationName: "directusFiles_modifiedBy_directusUsers_id"
	}),
	directusOperations: many(directusOperations),
	directusNotifications_recipient: many(directusNotifications, {
		relationName: "directusNotifications_recipient_directusUsers_id"
	}),
	directusNotifications_sender: many(directusNotifications, {
		relationName: "directusNotifications_sender_directusUsers_id"
	}),
	directusShares: many(directusShares),
	directusVersions_userCreated: many(directusVersions, {
		relationName: "directusVersions_userCreated_directusUsers_id"
	}),
	directusVersions_userUpdated: many(directusVersions, {
		relationName: "directusVersions_userUpdated_directusUsers_id"
	}),
	directusSessions: many(directusSessions),
	directusAccesses: many(directusAccess),
	directusDashboards: many(directusDashboards),
	directusPanels: many(directusPanels),
	directusPresets: many(directusPresets),
	directusComments_userCreated: many(directusComments, {
		relationName: "directusComments_userCreated_directusUsers_id"
	}),
	directusComments_userUpdated: many(directusComments, {
		relationName: "directusComments_userUpdated_directusUsers_id"
	}),
	categories_userCreated: many(categories, {
		relationName: "categories_userCreated_directusUsers_id"
	}),
	categories_userUpdated: many(categories, {
		relationName: "categories_userUpdated_directusUsers_id"
	}),
	subscriptionPackages_userCreated: many(subscriptionPackages, {
		relationName: "subscriptionPackages_userCreated_directusUsers_id"
	}),
	subscriptionPackages_userUpdated: many(subscriptionPackages, {
		relationName: "subscriptionPackages_userUpdated_directusUsers_id"
	}),
	courses_userCreated: many(courses, {
		relationName: "courses_userCreated_directusUsers_id"
	}),
	courses_userUpdated: many(courses, {
		relationName: "courses_userUpdated_directusUsers_id"
	}),
	organizations_userCreated: many(organizations, {
		relationName: "organizations_userCreated_directusUsers_id"
	}),
	organizations_userUpdated: many(organizations, {
		relationName: "organizations_userUpdated_directusUsers_id"
	}),
	banners_userCreated: many(banners, {
		relationName: "banners_userCreated_directusUsers_id"
	}),
	banners_userUpdated: many(banners, {
		relationName: "banners_userUpdated_directusUsers_id"
	}),
	coursesBundles_userCreated: many(coursesBundles, {
		relationName: "coursesBundles_userCreated_directusUsers_id"
	}),
	coursesBundles_userUpdated: many(coursesBundles, {
		relationName: "coursesBundles_userUpdated_directusUsers_id"
	}),
	coursesBundlesDirectusUsers: many(coursesBundlesDirectusUsers),
}));

export const directusFlowsRelations = relations(directusFlows, ({one, many}) => ({
	directusUser: one(directusUsers, {
		fields: [directusFlows.userCreated],
		references: [directusUsers.id]
	}),
	directusOperations: many(directusOperations),
	directusWebhooks: many(directusWebhooks),
}));

export const directusFilesRelations = relations(directusFiles, ({one, many}) => ({
	directusUser_uploadedBy: one(directusUsers, {
		fields: [directusFiles.uploadedBy],
		references: [directusUsers.id],
		relationName: "directusFiles_uploadedBy_directusUsers_id"
	}),
	directusUser_modifiedBy: one(directusUsers, {
		fields: [directusFiles.modifiedBy],
		references: [directusUsers.id],
		relationName: "directusFiles_modifiedBy_directusUsers_id"
	}),
	directusFolder: one(directusFolders, {
		fields: [directusFiles.folder],
		references: [directusFolders.id]
	}),
	directusSettings_projectLogo: many(directusSettings, {
		relationName: "directusSettings_projectLogo_directusFiles_id"
	}),
	directusSettings_publicForeground: many(directusSettings, {
		relationName: "directusSettings_publicForeground_directusFiles_id"
	}),
	directusSettings_publicBackground: many(directusSettings, {
		relationName: "directusSettings_publicBackground_directusFiles_id"
	}),
	directusSettings_publicFavicon: many(directusSettings, {
		relationName: "directusSettings_publicFavicon_directusFiles_id"
	}),
	categories: many(categories),
	homePages_heroImage: many(homePage, {
		relationName: "homePage_heroImage_directusFiles_id"
	}),
	homePages_aboutImageOne: many(homePage, {
		relationName: "homePage_aboutImageOne_directusFiles_id"
	}),
	homePages_aboutImageTwo: many(homePage, {
		relationName: "homePage_aboutImageTwo_directusFiles_id"
	}),
	subscriptionPackages_icon: many(subscriptionPackages, {
		relationName: "subscriptionPackages_icon_directusFiles_id"
	}),
	subscriptionPackages_thumbnailImage: many(subscriptionPackages, {
		relationName: "subscriptionPackages_thumbnailImage_directusFiles_id"
	}),
	instructors: many(instructors),
	courses: many(courses),
	organizations: many(organizations),
	banners: many(banners),
}));

export const directusCollectionsRelations = relations(directusCollections, ({one, many}) => ({
	directusCollection: one(directusCollections, {
		fields: [directusCollections.group],
		references: [directusCollections.collection],
		relationName: "directusCollections_group_directusCollections_collection"
	}),
	directusCollections: many(directusCollections, {
		relationName: "directusCollections_group_directusCollections_collection"
	}),
	directusShares: many(directusShares),
	directusVersions: many(directusVersions),
}));

export const directusOperationsRelations = relations(directusOperations, ({one, many}) => ({
	directusOperation_resolve: one(directusOperations, {
		fields: [directusOperations.resolve],
		references: [directusOperations.id],
		relationName: "directusOperations_resolve_directusOperations_id"
	}),
	directusOperations_resolve: many(directusOperations, {
		relationName: "directusOperations_resolve_directusOperations_id"
	}),
	directusOperation_reject: one(directusOperations, {
		fields: [directusOperations.reject],
		references: [directusOperations.id],
		relationName: "directusOperations_reject_directusOperations_id"
	}),
	directusOperations_reject: many(directusOperations, {
		relationName: "directusOperations_reject_directusOperations_id"
	}),
	directusFlow: one(directusFlows, {
		fields: [directusOperations.flow],
		references: [directusFlows.id]
	}),
	directusUser: one(directusUsers, {
		fields: [directusOperations.userCreated],
		references: [directusUsers.id]
	}),
}));

export const directusNotificationsRelations = relations(directusNotifications, ({one}) => ({
	directusUser_recipient: one(directusUsers, {
		fields: [directusNotifications.recipient],
		references: [directusUsers.id],
		relationName: "directusNotifications_recipient_directusUsers_id"
	}),
	directusUser_sender: one(directusUsers, {
		fields: [directusNotifications.sender],
		references: [directusUsers.id],
		relationName: "directusNotifications_sender_directusUsers_id"
	}),
}));

export const directusSharesRelations = relations(directusShares, ({one, many}) => ({
	directusCollection: one(directusCollections, {
		fields: [directusShares.collection],
		references: [directusCollections.collection]
	}),
	directusRole: one(directusRoles, {
		fields: [directusShares.role],
		references: [directusRoles.id]
	}),
	directusUser: one(directusUsers, {
		fields: [directusShares.userCreated],
		references: [directusUsers.id]
	}),
	directusSessions: many(directusSessions),
}));

export const directusVersionsRelations = relations(directusVersions, ({one}) => ({
	directusCollection: one(directusCollections, {
		fields: [directusVersions.collection],
		references: [directusCollections.collection]
	}),
	directusUser_userCreated: one(directusUsers, {
		fields: [directusVersions.userCreated],
		references: [directusUsers.id],
		relationName: "directusVersions_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [directusVersions.userUpdated],
		references: [directusUsers.id],
		relationName: "directusVersions_userUpdated_directusUsers_id"
	}),
}));

export const directusRevisionsRelations = relations(directusRevisions, ({one, many}) => ({
	directusRevision: one(directusRevisions, {
		fields: [directusRevisions.parent],
		references: [directusRevisions.id],
		relationName: "directusRevisions_parent_directusRevisions_id"
	}),
	directusRevisions: many(directusRevisions, {
		relationName: "directusRevisions_parent_directusRevisions_id"
	}),
}));

export const directusSessionsRelations = relations(directusSessions, ({one}) => ({
	directusUser: one(directusUsers, {
		fields: [directusSessions.user],
		references: [directusUsers.id]
	}),
	directusShare: one(directusShares, {
		fields: [directusSessions.share],
		references: [directusShares.id]
	}),
}));

export const directusWebhooksRelations = relations(directusWebhooks, ({one}) => ({
	directusFlow: one(directusFlows, {
		fields: [directusWebhooks.migratedFlow],
		references: [directusFlows.id]
	}),
}));

export const directusSettingsRelations = relations(directusSettings, ({one}) => ({
	directusFile_projectLogo: one(directusFiles, {
		fields: [directusSettings.projectLogo],
		references: [directusFiles.id],
		relationName: "directusSettings_projectLogo_directusFiles_id"
	}),
	directusFile_publicForeground: one(directusFiles, {
		fields: [directusSettings.publicForeground],
		references: [directusFiles.id],
		relationName: "directusSettings_publicForeground_directusFiles_id"
	}),
	directusFile_publicBackground: one(directusFiles, {
		fields: [directusSettings.publicBackground],
		references: [directusFiles.id],
		relationName: "directusSettings_publicBackground_directusFiles_id"
	}),
	directusFolder: one(directusFolders, {
		fields: [directusSettings.storageDefaultFolder],
		references: [directusFolders.id]
	}),
	directusFile_publicFavicon: one(directusFiles, {
		fields: [directusSettings.publicFavicon],
		references: [directusFiles.id],
		relationName: "directusSettings_publicFavicon_directusFiles_id"
	}),
	directusRole: one(directusRoles, {
		fields: [directusSettings.publicRegistrationRole],
		references: [directusRoles.id]
	}),
}));

export const directusAccessRelations = relations(directusAccess, ({one}) => ({
	directusRole: one(directusRoles, {
		fields: [directusAccess.role],
		references: [directusRoles.id]
	}),
	directusUser: one(directusUsers, {
		fields: [directusAccess.user],
		references: [directusUsers.id]
	}),
	directusPolicy: one(directusPolicies, {
		fields: [directusAccess.policy],
		references: [directusPolicies.id]
	}),
}));

export const directusPoliciesRelations = relations(directusPolicies, ({many}) => ({
	directusAccesses: many(directusAccess),
	directusPermissions: many(directusPermissions),
}));

export const directusPermissionsRelations = relations(directusPermissions, ({one}) => ({
	directusPolicy: one(directusPolicies, {
		fields: [directusPermissions.policy],
		references: [directusPolicies.id]
	}),
}));

export const directusDashboardsRelations = relations(directusDashboards, ({one, many}) => ({
	directusUser: one(directusUsers, {
		fields: [directusDashboards.userCreated],
		references: [directusUsers.id]
	}),
	directusPanels: many(directusPanels),
}));

export const directusPanelsRelations = relations(directusPanels, ({one}) => ({
	directusDashboard: one(directusDashboards, {
		fields: [directusPanels.dashboard],
		references: [directusDashboards.id]
	}),
	directusUser: one(directusUsers, {
		fields: [directusPanels.userCreated],
		references: [directusUsers.id]
	}),
}));

export const directusPresetsRelations = relations(directusPresets, ({one}) => ({
	directusUser: one(directusUsers, {
		fields: [directusPresets.user],
		references: [directusUsers.id]
	}),
	directusRole: one(directusRoles, {
		fields: [directusPresets.role],
		references: [directusRoles.id]
	}),
}));

export const directusCommentsRelations = relations(directusComments, ({one}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [directusComments.userCreated],
		references: [directusUsers.id],
		relationName: "directusComments_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [directusComments.userUpdated],
		references: [directusUsers.id],
		relationName: "directusComments_userUpdated_directusUsers_id"
	}),
}));

export const categoriesRelations = relations(categories, ({one, many}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [categories.userCreated],
		references: [directusUsers.id],
		relationName: "categories_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [categories.userUpdated],
		references: [directusUsers.id],
		relationName: "categories_userUpdated_directusUsers_id"
	}),
	directusFile: one(directusFiles, {
		fields: [categories.icon],
		references: [directusFiles.id]
	}),
	homePageCategories: many(homePageCategories),
	courses: many(courses),
}));

export const homePageRelations = relations(homePage, ({one, many}) => ({
	directusFile_heroImage: one(directusFiles, {
		fields: [homePage.heroImage],
		references: [directusFiles.id],
		relationName: "homePage_heroImage_directusFiles_id"
	}),
	directusFile_aboutImageOne: one(directusFiles, {
		fields: [homePage.aboutImageOne],
		references: [directusFiles.id],
		relationName: "homePage_aboutImageOne_directusFiles_id"
	}),
	directusFile_aboutImageTwo: one(directusFiles, {
		fields: [homePage.aboutImageTwo],
		references: [directusFiles.id],
		relationName: "homePage_aboutImageTwo_directusFiles_id"
	}),
	homePageCategories: many(homePageCategories),
}));

export const homePageCategoriesRelations = relations(homePageCategories, ({one}) => ({
	category: one(categories, {
		fields: [homePageCategories.categoriesId],
		references: [categories.id]
	}),
	homePage: one(homePage, {
		fields: [homePageCategories.homePageId],
		references: [homePage.id]
	}),
}));

export const subscriptionPackagesRelations = relations(subscriptionPackages, ({one}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [subscriptionPackages.userCreated],
		references: [directusUsers.id],
		relationName: "subscriptionPackages_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [subscriptionPackages.userUpdated],
		references: [directusUsers.id],
		relationName: "subscriptionPackages_userUpdated_directusUsers_id"
	}),
	directusFile_icon: one(directusFiles, {
		fields: [subscriptionPackages.icon],
		references: [directusFiles.id],
		relationName: "subscriptionPackages_icon_directusFiles_id"
	}),
	directusFile_thumbnailImage: one(directusFiles, {
		fields: [subscriptionPackages.thumbnailImage],
		references: [directusFiles.id],
		relationName: "subscriptionPackages_thumbnailImage_directusFiles_id"
	}),
}));

export const instructorsRelations = relations(instructors, ({one, many}) => ({
	directusFile: one(directusFiles, {
		fields: [instructors.profileImg],
		references: [directusFiles.id]
	}),
	courses: many(courses),
}));

export const coursesRelations = relations(courses, ({one, many}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [courses.userCreated],
		references: [directusUsers.id],
		relationName: "courses_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [courses.userUpdated],
		references: [directusUsers.id],
		relationName: "courses_userUpdated_directusUsers_id"
	}),
	category: one(categories, {
		fields: [courses.categoryId],
		references: [categories.id]
	}),
	instructor: one(instructors, {
		fields: [courses.instructorId],
		references: [instructors.id]
	}),
	directusFile: one(directusFiles, {
		fields: [courses.thumbnailImage],
		references: [directusFiles.id]
	}),
	coursesBundlesCourses: many(coursesBundlesCourses),
}));

export const organizationsRelations = relations(organizations, ({one, many}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [organizations.userCreated],
		references: [directusUsers.id],
		relationName: "organizations_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [organizations.userUpdated],
		references: [directusUsers.id],
		relationName: "organizations_userUpdated_directusUsers_id"
	}),
	directusFile: one(directusFiles, {
		fields: [organizations.logo],
		references: [directusFiles.id]
	}),
	coursesBundles: many(coursesBundles),
}));

export const bannersRelations = relations(banners, ({one}) => ({
	directusUser_userCreated: one(directusUsers, {
		fields: [banners.userCreated],
		references: [directusUsers.id],
		relationName: "banners_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [banners.userUpdated],
		references: [directusUsers.id],
		relationName: "banners_userUpdated_directusUsers_id"
	}),
	directusFile: one(directusFiles, {
		fields: [banners.bannerImage],
		references: [directusFiles.id]
	}),
}));

export const coursesBundlesCoursesRelations = relations(coursesBundlesCourses, ({one}) => ({
	course: one(courses, {
		fields: [coursesBundlesCourses.coursesId],
		references: [courses.id]
	}),
	coursesBundle: one(coursesBundles, {
		fields: [coursesBundlesCourses.coursesBundlesId],
		references: [coursesBundles.id]
	}),
}));

export const coursesBundlesRelations = relations(coursesBundles, ({one, many}) => ({
	coursesBundlesCourses: many(coursesBundlesCourses),
	directusUser_userCreated: one(directusUsers, {
		fields: [coursesBundles.userCreated],
		references: [directusUsers.id],
		relationName: "coursesBundles_userCreated_directusUsers_id"
	}),
	directusUser_userUpdated: one(directusUsers, {
		fields: [coursesBundles.userUpdated],
		references: [directusUsers.id],
		relationName: "coursesBundles_userUpdated_directusUsers_id"
	}),
	organization: one(organizations, {
		fields: [coursesBundles.organizationId],
		references: [organizations.id]
	}),
	coursesBundlesDirectusUsers: many(coursesBundlesDirectusUsers),
}));

export const coursesBundlesDirectusUsersRelations = relations(coursesBundlesDirectusUsers, ({one}) => ({
	directusUser: one(directusUsers, {
		fields: [coursesBundlesDirectusUsers.directusUsersId],
		references: [directusUsers.id]
	}),
	coursesBundle: one(coursesBundles, {
		fields: [coursesBundlesDirectusUsers.coursesBundlesId],
		references: [coursesBundles.id]
	}),
}));