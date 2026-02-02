<template>
  <div class="fivewhy-root">
     <fieldset class="custom-fieldset">
        <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5> {{$t('FiveWhyAnalysis.5Why')}}</h5> </label></legend>

      <div class="fivewhy-body">
        <!-- Tab Navigation - Responsive -->
        <div class="tab-wrapper">
          <TabView v-model:activeIndex="activeTab" class="modern-tabview" scrollable>
            <TabPanel v-if="hasData('Man')">
              <template #header>
                <TabHeaderItem icon="bi-person-fill" :label="$t('FiveWhyAnalysis.Man')" color="#dc3545" :active="activeTab === 0" />
              </template>
              <WhyChain :data="data.Man" color="danger" category="Man" />
            </TabPanel>

            <TabPanel v-if="hasData('Machine')">
              <template #header>
                <TabHeaderItem icon="bi-gear-fill" :label="$t('FiveWhyAnalysis.Machine')" color="#ffc107" :active="activeTab === 1" />
              </template>
              <WhyChain :data="data.Machine" color="warning" category="Machine" />
            </TabPanel>

            <TabPanel v-if="hasData('Material')">
              <template #header>
                <TabHeaderItem icon="bi-box-seam" :label="$t('FiveWhyAnalysis.Material')" color="#0dcaf0" :active="activeTab === 2" />
              </template>
              <WhyChain :data="data.Material" color="info" category="Material" />
            </TabPanel>

            <TabPanel v-if="hasData('Method')">
              <template #header>
                <TabHeaderItem icon="bi-list-check" :label="$t('FiveWhyAnalysis.Method')" color="#6c757d" :active="activeTab === 3" />
              </template>
              <WhyChain :data="data.Method" color="secondary" category="Method" />
            </TabPanel>

            <TabPanel v-if="hasData('Measurement')">
              <template #header>
                <TabHeaderItem icon="bi-rulers" :label="$t('FiveWhyAnalysis.Measurement')" color="#0d6efd" :active="activeTab === 4" />
              </template>
              <WhyChain :data="data.Measurement" color="blue-500" category="Measurement" />
            </TabPanel>

            <TabPanel v-if="hasData('Environment')">
              <template #header>
                <TabHeaderItem icon="bi-globe-americas" :label="$t('FiveWhyAnalysis.Environment')" color="#198754" :active="activeTab === 5" />
              </template>
              <WhyChain :data="data.Environment" color="success" category="Environment" />
            </TabPanel>
          </TabView>
        </div>
      </div>
    </fieldset>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import WhyChain from './WhyChain.vue';

const props = defineProps({
  data: { type: Object, required: true }
});

const activeTab = ref(0);
const hasData = (key) => props.data?.[key] && Object.keys(props.data[key]).length > 0;
</script>

<script>
import { h } from 'vue';

export default {
  components: {
    WhyChain,
    TabHeaderItem: {
      props: ['icon', 'label', 'color', 'active'],
      setup(props) {
        return () => h('div', { 
          class: 'custom-tab-header',
          class: { 'active': props.active },
          style: props.active ? { borderColor: props.color, backgroundColor: props.color + '20' } : {}
        }, [
          h('i', { class: `bi ${props.icon}`, style: { color: props.active ? props.color : '#6c757d' } }),
          h('span', { class: 'tab-text' }, props.label)
        ]);
      }
    }
  }
};
</script>

<style scoped>
/* ===== BASE & FIELDSET ===== */
.fivewhy-root {
  margin: 1rem 0;
}

.fivewhy-fieldset {
  border: 2px solid #e9ecef;
  border-radius: 1rem;
  padding: 1.5rem;
  background: #ffffff;
  box-shadow: 0 0.25rem 1rem rgba(0,0,0,0.05);
}

.fivewhy-legend {
  float: left;
  width: auto;
  padding: 0 1rem;
  margin-left: 0.5rem;
  font-size: inherit;
  border: none;
}

.legend-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  box-shadow: 0 0.125rem 0.5rem rgba(0,0,0,0.08);
  border: 2px solid #f8f9fa;
}

.legend-icon-wrapper {
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.1rem;
}

.legend-text h5 {
  font-weight: 700;
  color: #2c3e50;
  font-size: 1.1rem;
}

/* ===== TAB RESPONSIVE ===== */
:deep(.modern-tabview .p-tabview-nav) {
  display: flex;
  gap: 16px !important; 
  border: none;
  background: transparent;
  padding: 0.25rem;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
}

:deep(.modern-tabview .p-tabview-nav::-webkit-scrollbar) {
  height: 4px;
}

:deep(.modern-tabview .p-tabview-nav::-webkit-scrollbar-thumb) {
  background: #c1c1c1;
  border-radius: 4px;
}

:deep(.modern-tabview .p-tabview-nav li) {
  list-style: none !important;
  flex: 0 0 auto;
}

:deep(.modern-tabview .p-tabview-nav li .p-tabview-nav-link) {
  padding: 0 !important;
  background: none !important;
  border: none !important;
  text-decoration: none !important;
  cursor: pointer;
}

.custom-tab-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.75rem 1.25rem;
  background: #f8f9fa;
  border-radius: 0.75rem;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  cursor: pointer;
  user-select: none;
  min-width: 80px;
}

.custom-tab-header.active {
  background: white;
  box-shadow: 0 0.25rem 0.75rem rgba(0,0,0,0.1);
  transform: translateY(-2px);
}

.custom-tab-header i {
  font-size: 1.25rem;
  transition: transform 0.3s;
}

.custom-tab-header:hover i {
  transform: scale(1.1);
}

.tab-text {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

:deep(.p-tabview-panels) {
  padding: 1.5rem 0 0 0;
  background: transparent;
}

/* ===== SOURCES SECTION ===== */
.sources-wrapper {
  margin-top: 2rem;
}

.sources-card {
  border-radius: 0.75rem;
  overflow: hidden;
  transition: transform 0.3s;
}

.sources-card:hover {
  transform: translateY(-2px);
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);
}

.list-group-item {
  transition: all 0.2s;
  border-left-width: 4px !important;
}

.list-group-item:hover {
  background-color: #f8f9fa;
  padding-left: 1.5rem;
}

.list-group-item:last-child {
  border-bottom: none;
}

/* ===== RESPONSIVE BREAKPOINTS ===== */

/* Desktop Large (1200px+) */
@media (min-width: 1200px) {
  .fivewhy-fieldset {
    padding: 2rem;
  }
  
  .custom-tab-header {
    padding: 1rem 1.5rem;
    min-width: 100px;
  }
  
  .custom-tab-header i {
    font-size: 1.5rem;
  }
  
  .tab-text {
    font-size: 0.9rem;
  }
}

/* Tablet (768px - 991px) */
@media (max-width: 991px) {
  .fivewhy-fieldset {
    padding: 1rem;
  }
  
  .legend-content {
    padding: 0.4rem 0.75rem;
  }
  
  .legend-icon-wrapper {
    width: 2rem;
    height: 2rem;
    font-size: 1rem;
  }
  
  .legend-text h5 {
    font-size: 1rem;
  }
  
  .custom-tab-header {
    padding: 0.6rem 0.9rem;
    min-width: 70px;
  }
  
  .tab-text {
    font-size: 0.75rem;
  }
}

/* Mobile (< 768px) */
@media (max-width: 767px) {
  .fivewhy-root {
    margin: 0.5rem 0;
  }
  
  .fivewhy-fieldset {
    padding: 0.75rem;
    border-radius: 0.75rem;
    border-width: 1px;
  }
  
  .fivewhy-legend {
    margin-left: 0;
    padding: 0 0.5rem;
  }
  
  .legend-content {
    padding: 0.3rem 0.6rem;
    gap: 0.5rem;
    border-radius: 1.5rem;
  }
  
  .legend-icon-wrapper {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.875rem;
  }
  
  .legend-text h5 {
    font-size: 0.9rem;
  }
  
  .legend-text small {
    display: none;
  }
  
  /* Tab Mobile: Icon saja, text lebih kecil */
  .custom-tab-header {
    padding: 0.5rem;
    min-width: 60px;
    gap: 0.25rem;
  }
  
  .custom-tab-header i {
    font-size: 1.1rem;
  }
  
  .tab-text {
    font-size: 0.65rem;
    letter-spacing: 0;
  }
  
  :deep(.p-tabview-panels) {
    padding: 1rem 0 0 0;
  }
  
  /* Sources Mobile */
  .sources-wrapper {
    margin-top: 1.5rem;
  }
  
  .card-header {
    padding: 0.75rem !important;
  }
  
  .card-header h6 {
    font-size: 0.9rem;
  }
  
  .list-group-item {
    padding: 0.75rem !important;
  }
}

/* Mobile Small (< 576px) */
@media (max-width: 575px) {
  .custom-tab-header {
    min-width: 50px;
    padding: 0.4rem;
    border-radius: 0.5rem;
  }
  
  .tab-text {
    font-size: 0.6rem;
  }
  
  .custom-tab-header i {
    font-size: 1rem;
  }
  
  .badge {
    font-size: 0.7rem;
    padding: 0.25em 0.5em;
  }
}

/* ===== DARK MODE ===== */
@media (prefers-color-scheme: dark) {
  :global(.dark-mode) .fivewhy-fieldset {
    background: #1e293b;
    border-color: #334155;
  }
  
  :global(.dark-mode) .legend-content {
    background: #0f172a;
    border-color: #334155;
  }
  
  :global(.dark-mode) .legend-text h5 {
    color: #f8fafc;
  }
  
  :global(.dark-mode) .custom-tab-header {
    background: #334155;
  }
  
  :global(.dark-mode) .tab-text {
    color: #94a3b8;
  }
  
  :global(.dark-mode) .sources-card {
    background: #1e293b;
  }
}
</style>