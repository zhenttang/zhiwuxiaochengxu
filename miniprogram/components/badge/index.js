// components/badge/index.js
Component({
  properties: {
    type: {
      type: String,
      value: 'diff'
    },
    value: {
      type: String,
      value: ''
    }
  },

  data: {
    label: '',
    className: ''
  },

  observers: {
    'value': function(value) {
      const labels = {
        Easy: '简单',
        Medium: '适中',
        Hard: '困难',
        High: '喜阳',
        Low: '耐阴'
      };
      
      const classMap = {
        Easy: 'badge-easy',
        Medium: 'badge-medium',
        Hard: 'badge-hard',
        High: 'badge-high',
        Low: 'badge-low'
      };
      
      this.setData({
        label: labels[value] || value,
        className: classMap[value] || ''
      });
    }
  }
});

