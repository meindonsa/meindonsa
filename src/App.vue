<script setup lang="ts">
import Contact from '@/components/contact/Contact.vue'
import Experience from '@/components/experience/Experience.vue'
import Footer from '@/components/Footer.vue'
import Navbar from '@/components/Navbar.vue'
import Projects from '@/components/project/Projects.vue'
import Services from '@/components/service/Services.vue'
import Skills from '@/components/skill/Skills.vue'
</script>

<template>
  <div class="min-h-screen bg-editor font-sans text-body">
    <Navbar />
    <main>
      <Services />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
