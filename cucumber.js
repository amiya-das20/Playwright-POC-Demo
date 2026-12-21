module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: [
      'support/world.js',
      'support/hooks.js',
      'step-definitions/**/*.steps.js'
    ],
    format: [
      'progress',
      'html:reports/cucumber-report.html'
    ]
  }
};
