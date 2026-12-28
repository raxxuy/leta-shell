project('leta-shell', version: '0.0.0')

app_id = 'dev.raxxuy.leta-shell'
name = meson.project_name()
root = meson.project_source_root()
prefix = get_option('prefix')
datadir = get_option('datadir')
bindir = get_option('bindir')
libdir = get_option('libdir')
pkgdatadir = prefix / datadir / app_id

gnim = find_program('gnim', 'node_modules/.bin/gnim')


# bundle
custom_target(
  command: [
    gnim,
    'bundle',
    '--id', app_id,
    root / 'src' / 'main.tsx',
    '-o', '@OUTPUT@',
  ],
  install: true,
  install_dir: pkgdatadir,
  output: 'gresource',
)

# executable
custom_target(
  command: [
    gnim,
    'exe',
    pkgdatadir / 'gresource',
    '-o', '@OUTPUT@',
    '--id', app_id,
    '--prefix', prefix,
    '--datadir', datadir,
    '--libdir', libdir,
  ],
  output: name + '.js',
  install: true,
  install_dir: pkgdatadir,
)

# Runtime assets used by the theme compiler.
install_subdir('scss', install_dir: pkgdatadir)
install_subdir('templates', install_dir: pkgdatadir)
if import('fs').exists('tailwind.extend.css')
  install_data('tailwind.extend.css', install_dir: pkgdatadir)
endif

# wrapper
custom_target(
  command: [
    find_program('echo'),
    '#!@0@\nLETA_SHELL_ASSETS="@3@" LD_PRELOAD="@1@/libgtk4-layer-shell.so" exec "@2@" "$@"'.format(
      find_program('bash').full_path(),
      dependency('gtk4-layer-shell-0').get_variable('libdir'),
      pkgdatadir / name + '.js',
      pkgdatadir,
    ),
  ],
  output: name,
  capture: true,
  install: true,
  install_dir: prefix / bindir,
  install_mode: 'rwxr-xr-x',
)
