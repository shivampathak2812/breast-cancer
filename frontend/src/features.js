export const FEATURES = [
  // ── Mean ──────────────────────────────────────────────────────────────────
  { id: "mean_radius",            label: "Radius (Mean)",              group: "Mean",   min: 6,    max: 30,   step: 0.01 },
  { id: "mean_texture",           label: "Texture (Mean)",             group: "Mean",   min: 9,    max: 40,   step: 0.01 },
  { id: "mean_perimeter",         label: "Perimeter (Mean)",           group: "Mean",   min: 40,   max: 190,  step: 0.1  },
  { id: "mean_area",              label: "Area (Mean)",                group: "Mean",   min: 140,  max: 2600, step: 1    },
  { id: "mean_smoothness",        label: "Smoothness (Mean)",          group: "Mean",   min: 0.05, max: 0.17, step: 0.001},
  { id: "mean_compactness",       label: "Compactness (Mean)",         group: "Mean",   min: 0.02, max: 0.35, step: 0.001},
  { id: "mean_concavity",         label: "Concavity (Mean)",           group: "Mean",   min: 0,    max: 0.43, step: 0.001},
  { id: "mean_concave_points",    label: "Concave Points (Mean)",      group: "Mean",   min: 0,    max: 0.20, step: 0.001},
  { id: "mean_symmetry",          label: "Symmetry (Mean)",            group: "Mean",   min: 0.1,  max: 0.30, step: 0.001},
  { id: "mean_fractal_dimension", label: "Fractal Dimension (Mean)",   group: "Mean",   min: 0.05, max: 0.10, step: 0.0001},

  // ── Std Error ─────────────────────────────────────────────────────────────
  { id: "radius_se",              label: "Radius (SE)",                group: "SE",     min: 0.1,  max: 2.9,  step: 0.001},
  { id: "texture_se",             label: "Texture (SE)",               group: "SE",     min: 0.3,  max: 4.9,  step: 0.001},
  { id: "perimeter_se",           label: "Perimeter (SE)",             group: "SE",     min: 0.7,  max: 22,   step: 0.01 },
  { id: "area_se",                label: "Area (SE)",                  group: "SE",     min: 6,    max: 542,  step: 0.1  },
  { id: "smoothness_se",          label: "Smoothness (SE)",            group: "SE",     min: 0.001,max: 0.031,step: 0.0001},
  { id: "compactness_se",         label: "Compactness (SE)",           group: "SE",     min: 0.002,max: 0.135,step: 0.0001},
  { id: "concavity_se",           label: "Concavity (SE)",             group: "SE",     min: 0,    max: 0.40, step: 0.0001},
  { id: "concave_points_se",      label: "Concave Points (SE)",        group: "SE",     min: 0,    max: 0.053,step: 0.0001},
  { id: "symmetry_se",            label: "Symmetry (SE)",              group: "SE",     min: 0.007,max: 0.079,step: 0.0001},
  { id: "fractal_dimension_se",   label: "Fractal Dimension (SE)",     group: "SE",     min: 0.0008,max:0.030,step: 0.0001},

  // ── Worst ─────────────────────────────────────────────────────────────────
  { id: "worst_radius",           label: "Radius (Worst)",             group: "Worst",  min: 7,    max: 37,   step: 0.01 },
  { id: "worst_texture",          label: "Texture (Worst)",            group: "Worst",  min: 12,   max: 50,   step: 0.01 },
  { id: "worst_perimeter",        label: "Perimeter (Worst)",          group: "Worst",  min: 50,   max: 252,  step: 0.1  },
  { id: "worst_area",             label: "Area (Worst)",               group: "Worst",  min: 185,  max: 4254, step: 1    },
  { id: "worst_smoothness",       label: "Smoothness (Worst)",         group: "Worst",  min: 0.07, max: 0.22, step: 0.001},
  { id: "worst_compactness",      label: "Compactness (Worst)",        group: "Worst",  min: 0.02, max: 1.06, step: 0.001},
  { id: "worst_concavity",        label: "Concavity (Worst)",          group: "Worst",  min: 0,    max: 1.25, step: 0.001},
  { id: "worst_concave_points",   label: "Concave Points (Worst)",     group: "Worst",  min: 0,    max: 0.29, step: 0.001},
  { id: "worst_symmetry",         label: "Symmetry (Worst)",           group: "Worst",  min: 0.15, max: 0.66, step: 0.001},
  { id: "worst_fractal_dimension",label: "Fractal Dimension (Worst)",  group: "Worst",  min: 0.055,max: 0.208,step: 0.0001},
];

export const SAMPLE_BENIGN = [
  13.54, 14.36, 87.46, 566.3, 0.09779, 0.08129, 0.06664, 0.04781, 0.1885,
  0.05766, 0.2699, 0.7886, 2.058, 23.56, 0.008462, 0.0146, 0.02387, 0.01315,
  0.0198, 0.0023, 15.11, 19.26, 99.7, 711.2, 0.144, 0.1773, 0.239, 0.1288,
  0.2977, 0.07259,
];

export const SAMPLE_MALIGNANT = [
  20.57, 17.77, 132.9, 1326.0, 0.08474, 0.07864, 0.0869, 0.07017, 0.1812,
  0.05667, 0.5435, 0.7339, 3.398, 74.08, 0.005225, 0.01308, 0.0186, 0.0134,
  0.01389, 0.003532, 24.99, 23.41, 158.8, 1956.0, 0.1238, 0.1866, 0.2416,
  0.186, 0.275, 0.08902,
];

export const GROUPS = ["Mean", "SE", "Worst"];
