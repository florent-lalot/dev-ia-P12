'use client';

import { useState } from 'react';
import styles from './Claim.module.css';
import { autoTagClaim } from '@/api-client.js';

export default function ClaimComponent({ claim, isSelected, onClick, onTagClick, onTagUpdate }) {
    const [isTagging, setIsTagging] = useState(false);
    const [error, setError] = useState(null);

    const handleTagClick = (e) => {
        e.stopPropagation();

        if (claim.tag && onTagClick) {
            onTagClick(claim.tag);
        }
    };

    const handleAutoTag = async (e) => {
        e.stopPropagation();

        setIsTagging(true);
        setError(null);

        try {
            const tag = await autoTagClaim(claim.id);

            if (onTagUpdate) {
                onTagUpdate(claim.id, tag);
            }
        } catch (err) {
            console.error('Error auto-tagging claim:', err);
            setError('Auto-tagging failed. Please try again.');
        } finally {
            setIsTagging(false);
        }
    };

    return (
        <div
            className={`${styles.container} ${isSelected ? styles.selected : ''}`}
            onClick={onClick}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
        >
            <div className={styles.content}>
                <p
                    className={styles.text}
                    id={`claim-content-${claim.id}`}
                >
                    {claim.content}
                </p>
                {claim.tag && (
                    <button
                        className={styles.tag}
                        onClick={handleTagClick}
                        aria-label={`Navigate to ${claim.tag} inbox`}
                        title={`Go to ${claim.tag} inbox`}
                    >
                        {claim.tag}
                    </button>
                )}
                {!claim.tag && (
                    <button
                        className={styles.autoTag}
                        onClick={handleAutoTag}
                        disabled={isTagging}
                        aria-busy={isTagging}
                    >
                        {isTagging ? 'Tagging...' : 'Auto-tag with AI'}
                    </button>
                )}
                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
}