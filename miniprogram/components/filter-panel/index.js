Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    },
    filters: {
      type: Object,
      value: {
        difficulty: 'All',
        sunlight: 'All',
        time: 'All'
      }
    },
    darkMode: {
      type: Boolean,
      value: false
    }
  },

  data: {
    localFilters: {
      difficulty: 'All',
      sunlight: 'All',
      time: 'All'
    },
    difficulties: ['All', 'Easy', 'Medium', 'Hard'],
    sunlights: ['All', 'High', 'Medium', 'Low'],
    times: ['All', 'Short', 'Long']
  },

  observers: {
    'filters': function(filters) {
      if (!filters) return;
      this.setData({
        localFilters: {
          difficulty: filters.difficulty || 'All',
          sunlight: filters.sunlight || 'All',
          time: filters.time || 'All'
        }
      });
    }
  },

  methods: {
    onClose() {
      this.triggerEvent('close');
    },

    selectDifficulty(e) {
      const value = e.currentTarget.dataset.value;
      const updated = { ...this.data.localFilters, difficulty: value };
      this.setData({ localFilters: updated });
      this.triggerEvent('change', updated);
    },

    selectSunlight(e) {
      const value = e.currentTarget.dataset.value;
      const updated = { ...this.data.localFilters, sunlight: value };
      this.setData({ localFilters: updated });
      this.triggerEvent('change', updated);
    },

    selectTime(e) {
      const value = e.currentTarget.dataset.value;
      const updated = { ...this.data.localFilters, time: value };
      this.setData({ localFilters: updated });
      this.triggerEvent('change', updated);
    },

    onReset() {
      const defaultFilters = {
        difficulty: 'All',
        sunlight: 'All',
        time: 'All'
      };
      this.setData({ localFilters: defaultFilters });
      this.triggerEvent('change', defaultFilters);
      this.triggerEvent('close');
    }
  }
});

