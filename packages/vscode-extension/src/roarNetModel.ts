// Entry point of the shared TypeMF module "roar-net-model" (see "typemf.modules" in
// package.json). The TypeMF runtime loads it on first use and registers the mapping and
// variability packages in its shared registry, so that other TypeMF extensions - e.g. the
// instance editor opening a variability-mapping.json - know these metamodels. The UVL
// reader is registered for ".uvl" files ("resourceFactories"), so that references from a
// mapping into a UVL feature model resolve.
export * from "./core/model/mapping/MappingFactory.js";
export {
  Ids as MappingIds,
  type MappingPackage,
} from "./core/model/mapping/MappingPackage.js";
export * from "./core/model/mapping/impl/MappingFactoryImpl.js";
export * from "./core/model/mapping/impl/MappingImpl.js";
export * from "./core/model/mapping/impl/MappingModelImpl.js";
export * from "./core/model/mapping/impl/MappingPackageImpl.js";
export * from "./core/model/mapping/types/Mapping.js";
export * from "./core/model/mapping/types/MappingModel.js";
export * from "./core/model/mapping/util/MappingSwitch.js";
export * from "./core/model/mapping/util/MappingTypeGuards.js";
export * from "./core/model/variability/VariabilityFactory.js";
export {
  Ids as VariabilityIds,
  type VariabilityPackage,
} from "./core/model/variability/VariabilityPackage.js";
export * from "./core/model/variability/impl/FeatureImpl.js";
export * from "./core/model/variability/impl/FeatureModelImpl.js";
export * from "./core/model/variability/impl/GroupImpl.js";
export * from "./core/model/variability/impl/VariabilityFactoryImpl.js";
export * from "./core/model/variability/impl/VariabilityPackageImpl.js";
export * from "./core/model/variability/types/Feature.js";
export * from "./core/model/variability/types/FeatureModel.js";
export * from "./core/model/variability/types/FeatureType.js";
export * from "./core/model/variability/types/Group.js";
export * from "./core/model/variability/types/GroupKind.js";
export * from "./core/model/variability/util/VariabilitySwitch.js";
export * from "./core/model/variability/util/VariabilityTypeGuards.js";
export { UvlResourceFactory } from "./core/uvl/UvlResourceFactory.js";
