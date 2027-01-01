<script setup>
const getRandomImage = () => Math.floor(Math.random() * 7) + 1;

// useState hands the server's pick to the browser, so both render the same image.
const randomImage = useState("background-image", getRandomImage);

const loaded = ref(false);
const shutterKey = ref(0);

onMounted(() => {
	loaded.value = true;
});

useRouter().afterEach(() => {
	randomImage.value = getRandomImage();
	loaded.value = false;
	shutterKey.value += 1;

	setTimeout(() => {
		loaded.value = true;
	}, 100);
});
</script>

<template>
	<div
		class="grid grid-rows-[auto,1fr] md:grid-cols-3 md:grid-rows-1 gap-4 max-w-7xl relative z-10"
	>
		<MainNavigation />
		<slot />
	</div>

	<picture class="fixed inset-0">
		<img
			alt=""
			aria-hidden="true"
			class="transition-opacity duration-2000 w-full h-screen object-cover z-0"
			:class="[loaded ? 'opacity-10' : 'opacity-0']"
			:src="`/images/bg${randomImage}.jpg`"
		/>
	</picture>
	<div
		:key="shutterKey"
		class="shutter fixed w-full h-screen object-cover z-50 pointer-events-none"
	>

	</div>
</template>

<style>
picture {
	background:
		radial-gradient(hsl(0 0% 0% / 20%) 0.5px, transparent 0.5px) 0 0 /3px 3px,
		radial-gradient(hsl(0 0% 0% / 20%) 0.5px, transparent 0.5px) 1px 1px /3px
			3px,
		radial-gradient(hsl(0 0% 0% / 20%) 0.5px, transparent 0.5px) 2px 2px /3px
			3px;
}
</style>
