import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Get hierarchy levels data
resolver.define('getHierarchyLevels', (req) => {
    console.log('Getting hierarchy levels:', req);

    // Default hierarchy configuration with proper level numbering
    const hierarchyLevels = [
        {
            id: 4,
            name: 'Subtask',
            workTypes: ['All subtask work types'],
            isDefault: false,
            level: -1
        },
        {
            id: 3,
            name: 'Story',
            workTypes: ['All other standard work types'],
            isDefault: false,
            level: 0
        },
        {
            id: 2,
            name: 'Epic',
            workTypes: ['Epic (migrated)'],
            isDefault: true,
            level: 1
        }
    ];

    // Sort by level descending (highest level first)
    hierarchyLevels.sort((a, b) => b.level - a.level);

    // Log work types with their hierarchy levels
    console.log('=== HIERARCHY WORK TYPES MAPPING ===');
    hierarchyLevels.forEach(level => {
        console.log(`Level ${level.level}: "${level.name}" -> Work Types: ${level.workTypes.join(', ')}`);
    });
    console.log('=====================================');

    console.log('Returning hierarchy levels:', hierarchyLevels);
    return hierarchyLevels;
});

// Save hierarchy levels
resolver.define('saveHierarchyLevels', (req) => {
    console.log('Saving hierarchy levels:', req);
    
    const { levels } = req.payload;
    
    // Log the saved hierarchy with work types and levels
    console.log('=== SAVING HIERARCHY MAPPING ===');
    levels.forEach(level => {
        console.log(`Saving Level ${level.level}: "${level.name}" -> Work Types: ${level.workTypes.join(', ')}`);
    });
    console.log('=================================');
    
    // In a real implementation, you would save to storage
    // For now, just return success
    return { success: true, message: 'Hierarchy levels saved successfully' };
});

// Add a new hierarchy level
resolver.define('addHierarchyLevel', (req) => {
    console.log('Adding hierarchy level:', req);
    
    const { name, currentLevels } = req.payload;
    
    // Find the highest level number and add 1 to create a new level above it
    const maxLevel = Math.max(...currentLevels.map(level => level.level));
    const newLevel = maxLevel + 1;
    
    const newLevelData = {
        id: Date.now(), // Simple ID generation
        name: name || 'New Level',
        level: newLevel,
        workTypes: ['All work types'],
        isDefault: false
    };
    
    // Log the new level being added
    console.log(`=== ADDING NEW HIERARCHY LEVEL ===`);
    console.log(`New Level ${newLevelData.level}: "${newLevelData.name}" -> Work Types: ${newLevelData.workTypes.join(', ')}`);
    console.log('===================================');
    
    // In a real implementation, you would add to storage
    return { 
        success: true, 
        level: newLevelData
    };
});


export const handler = resolver.getDefinitions();

