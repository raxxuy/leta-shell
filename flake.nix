{
  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";

    astal = {
      url = "github:aylur/astal";
      inputs.nixpkgs.follows = "nixpkgs";
    };

    leta-toolkit = {
      url = "github:raxxuy/leta-toolkit";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    {
      self,
      nixpkgs,
      astal,
      leta-toolkit,
    }:
    let
      inherit (nixpkgs) lib;

      forAllSystems =
        f:
        lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f system nixpkgs.legacyPackages.${system});
    in
    {
      packages = forAllSystems (
        system: pkgs:
        let
          inherit (lib.importJSON ./package.json) name version;

          astal-hyprland = astal.packages.${system}.hyprland.overrideAttrs (old: {
            postPatch = (old.postPatch or "") + ''
              # Hyprland >= 0.5x omits "id" from an empty specialWorkspace object.
              # Patch only the expression so upstream formatting changes don't break it.
              substituteInPlace src/monitor.vala \
                --replace-fail \
                  '(int)obj.get_object_member("specialWorkspace").get_int_member("id")' \
                  '(int)obj.get_object_member("specialWorkspace").get_int_member_with_default("id", 0)'
            '';
          });

          runtimeTools = [
            pkgs.dart-sass
            leta-toolkit.packages.${system}.default
          ];
        in
        {
          default = pkgs.stdenv.mkDerivation (finalAttrs: {
            inherit version;
            pname = name;
            src = ./.;

            pnpmDeps = pkgs.fetchPnpmDeps {
              inherit (finalAttrs) pname version src;
              fetcherVersion = 4;
              hash = "sha256-+cdQtdCxRd0M0jihFrVpZZyGLzzJL7YaJ3UPnbGDRwM=";
            };

            nativeBuildInputs = [
              pkgs.gobject-introspection
              pkgs.meson
              pkgs.ninja
              pkgs.nodejs
              pkgs.pkg-config
              pkgs.pnpm
              pkgs.pnpmConfigHook
              pkgs.wrapGAppsHook4
            ];

            buildInputs = [
              pkgs.gjs
              pkgs.glib
              pkgs.glib-networking
              pkgs.gtk4
              pkgs.gtk4-layer-shell
              astal-hyprland
              astal.packages.${system}.mpris
              astal.packages.${system}.wireplumber
            ]
            ++ runtimeTools;

            dontPnpmConfigure = true;
            preConfigure = "pnpmConfigHook";

            preFixup = ''
              gappsWrapperArgs+=(--prefix PATH : ${lib.makeBinPath runtimeTools})
            '';
          });
        }
      );

      devShells = forAllSystems (
        system: pkgs: {
          default = pkgs.mkShell {
            inputsFrom = [ self.packages.${system}.default ];
            shellHook = ''
              export GIO_EXTRA_MODULES="${pkgs.glib-networking}/lib/gio/modules:$GIO_EXTRA_MODULES"
            '';
          };
        }
      );
    };
}
