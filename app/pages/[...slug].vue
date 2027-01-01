<script setup>
const route = useRoute();

const { data: page } = await useAsyncData(`page-${route.path}`, () => {
	return queryCollection("content").path(route.path).first();
});

if (!page.value) {
	throw createError({
		fatal: true,
		statusCode: 404,
		statusMessage: "Page not found",
	});
}

// The leading underscore in the content titles is a visual element of the headings.
const pageTitle = page.value.title.replace(/^_/, "");

useSeoMeta({
	description: page.value.description || undefined,
	title: pageTitle === "Opera Civil" ? pageTitle : `${pageTitle} – Opera Civil`,
});
</script>

<template>
	<ContentRenderer
		class="prose p-4 md:col-span-2 max-w-4xl min-w-0 wrap-break-word"
		v-if="page"
		:prose="true"
		:value="page"
	/>
</template>
