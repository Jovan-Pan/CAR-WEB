<template>
  <div class="chain-wrapper">
    <div class="category-label" :class="'text-' + color">
      <i :class="categoryIcon" class="me-2"></i>
      <span class="d-none d-md-inline">{{ $t(`FiveWhyAnalysis.${category}`) }}</span>
      <span class="d-md-none">{{ $t(`FiveWhyAnalysis.${category}`) }}</span>
    </div>
    
    <div class="timeline">
      <div v-for="n in 5" :key="n" class="timeline-row" :style="{ animationDelay: (n * 0.1) + 's' }">
        <!-- Left: Number & Connector -->
        <div class="timeline-col-left">
          <div class="node" :class="'bg-' + color">
            {{ n }}
          </div>
          <div v-if="n < 5" class="connector" :class="'bg-' + color"></div>
        </div>
        
        <!-- Right: Content -->
        <div class="timeline-col-right">
          <div class="why-card">
            <div class="card-body">
              <p class="mb-0">{{ data['Why' + n] }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  data: { type: Object, required: true },
  color: { type: String, required: true },
  category: { type: String, required: true }
});

const categoryIcon = computed(() => ({
  'Man': 'bi-person-fill',
  'Machine': 'bi-gear-fill',
  'Material': 'bi-box-seam',
  'Method': 'bi-list-check',
  'Measurement': 'bi-rulers',
  'Environment': 'bi-globe'
}[props.category] || 'bi-circle-fill'));
</script>

<style scoped>
.chain-wrapper {
  animation: fadeIn 0.5s ease-out;
}

.category-label {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid currentColor;
  display: flex;
  align-items: center;
  opacity: 0.9;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.timeline-row {
  display: flex;
  animation: slideIn 0.5s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

.timeline-col-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 50px;
  flex-shrink: 0;
  margin-right: 1rem;
}

.node {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 0.9rem;
  box-shadow: 0 0.25rem 0.5rem rgba(0,0,0,0.2);
  flex-shrink: 0;
  z-index: 2;
}

.connector {
  width: 3px;
  flex: 1;
  margin-top: 0.5rem;
  opacity: 0.25;
  min-height: 2rem;
}

.timeline-col-right {
  flex: 1;
  min-width: 0; /* Fix text overflow */
}

.why-card {
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0,0,0,0.05);
  border: 1px solid #e9ecef;
  border-left: 4px solid currentColor;
  /* padding: 1.25rem;
  height: 100%; */
  padding: 0.8rem;
  height: auto;
  transition: all 0.3s;
}

.why-card:hover {
  box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.1);
  transform: translateY(-2px);
}

.card-header-mobile {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  opacity: 0.7;
}

.card-body {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #495057;
  text-align: justify;
}

.card-footer {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px dashed #dee2e6;
}

.root-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  background: #d1e7dd;
  color: #0f5132;
  border-radius: 2rem;
  font-size: 0.8rem;
  font-weight: 700;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* TABLET */
@media (max-width: 991px) {
  .timeline-col-left {
    width: 45px;
    margin-right: 0.75rem;
  }
  
  .node {
    width: 35px;
    height: 35px;
    font-size: 0.85rem;
  }
  
  .why-card {
    padding: 1rem;
  }
  
  .card-body {
    font-size: 0.9rem;
  }
}

/* MOBILE */
@media (max-width: 767px) {
  .category-label {
    font-size: 1rem;
    margin-bottom: 1rem;
  }
  
  .timeline {
    gap: 1rem;
  }
  
  .timeline-col-left {
    width: 35px;
    margin-right: 0.5rem;
  }
  
  .node {
    width: 30px;
    height: 30px;
    font-size: 0.8rem;
  }
  
  .connector {
    width: 2px;
  }
  
  .why-card {
    padding: 0.875rem;
    border-left-width: 3px;
  }
  
  .card-body {
    font-size: 0.875rem;
    line-height: 1.5;
  }
  
  .root-badge {
    font-size: 0.75rem;
    padding: 0.2rem 0.6rem;
  }
}

/* DARK MODE */
:global(.dark-mode) .why-card {
  background: #1e293b;
  border-color: #334155;
}

:global(.dark-mode) .card-body {
  color: #cbd5e1;
}

:global(.dark-mode) .card-header-mobile {
  color: inherit;
}
</style>