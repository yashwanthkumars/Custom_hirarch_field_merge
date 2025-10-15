import React, { useEffect, useState } from 'react';
import { invoke } from '@forge/bridge';
import './App.css';

function App() {
    const [hierarchyLevels, setHierarchyLevels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Load hierarchy levels on component mount
    useEffect(() => {
        loadHierarchyLevels();
    }, []);

    const loadHierarchyLevels = async () => {
        try {
            setLoading(true);
            const levels = await invoke('getHierarchyLevels');
            setHierarchyLevels(levels);
        } catch (error) {
            console.error('Error loading hierarchy levels:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateLevelName = (levelId, newName) => {
        setHierarchyLevels(levels =>
            levels.map(level => {
                if (level.id === levelId) {
                    const updatedLevel = { ...level, name: newName };
                    console.log(`Updated Level ${updatedLevel.level}: "${updatedLevel.name}" -> Work Types: ${updatedLevel.workTypes.join(', ')}`);
                    return updatedLevel;
                }
                return level;
            })
        );
    };

    const addNewLevel = async () => {
        try {
            const result = await invoke('addHierarchyLevel', { 
                name: 'New Level', 
                currentLevels: hierarchyLevels 
            });
            if (result.success) {
                // Add the new level and re-sort by level (highest first)
                const updatedLevels = [...hierarchyLevels, result.level];
                setHierarchyLevels(updatedLevels.sort((a, b) => b.level - a.level));
            }
        } catch (error) {
            console.error('Error adding hierarchy level:', error);
        }
    };

    const saveChanges = async () => {
        try {
            setSaving(true);
            const result = await invoke('saveHierarchyLevels', { levels: hierarchyLevels });
            if (result.success) {
                alert('Changes saved successfully!');
            }
        } catch (error) {
            console.error('Error saving hierarchy levels:', error);
            alert('Error saving changes. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading hierarchy configuration...</div>;
    }

    return (
        <div className="hierarchy-manager">
            <header className="header">
                <h1>custom-hierarchy-manager</h1>
            </header>

            <div className="hierarchy-table">
                <div className="table-header">
                    <div className="col-number">#</div>
                    <div className="col-level-name">Level Name</div>
                    <div className="col-work-types">Jira work types</div>
                    <div className="col-actions">Actions</div>
                </div>

                {hierarchyLevels.map((levelItem, index) => (
                    <div key={levelItem.id} className="table-row">
                        <div className="col-number">{levelItem.level}</div>
                        <div className="col-level-name">
                            <input
                                type="text"
                                value={levelItem.name}
                                onChange={(e) => updateLevelName(levelItem.id, e.target.value)}
                                className="level-name-input"
                            />
                        </div>
                        <div className="col-work-types">
                            <div className="work-types-info">
                                <span className="back-arrow">←</span>
                                <span className="work-type-text">
                                    {levelItem.workTypes.join(', ')}
                                </span>
                            </div>
                        </div>
                        <div className="col-actions">
                            <button className="action-button">⌄</button>
                        </div>
                    </div>
                ))}

                <div className="add-level-row">
                    <button onClick={addNewLevel} className="add-level-button">
                        + Create Level
                    </button>
                </div>
            </div>

            <div className="footer">
                <button 
                    onClick={saveChanges} 
                    disabled={saving}
                    className="save-button"
                >
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
}

export default App;
