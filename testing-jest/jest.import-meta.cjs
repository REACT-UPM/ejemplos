// import.meta lo entiende Vite, no Jest. Este plugin de Babel lo cambia por un
// objeto normal, para que funcionen import.meta.env y React Router.
module.exports = ({ template }) => ({
  visitor: {
    MetaProperty(path) {
      path.replaceWith(template.expression.ast("({ env: process.env })"));
    },
  },
});
