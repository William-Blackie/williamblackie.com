// ESLint and Volar still depend on the TypeScript 6 compiler API.
function readPackage(pkg) {
    const range = pkg.peerDependencies?.typescript
    if (range === '>=4.8.4 <6.1.0' || range === '<7') {
        delete pkg.peerDependencies.typescript
        pkg.dependencies = { ...pkg.dependencies, typescript: '6.0.3' }
    }
    return pkg
}

export const hooks = { readPackage }
