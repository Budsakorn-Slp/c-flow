import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import { Image, Icon } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';
// import { VERSION_NO, getIsAdmin, getIsNpiAdmin } from '../../../../lib'
import { VERSION_NO } from '../../../../lib';
import GenerateItemMenu from '../views/itemMenu';

class MenuMaster extends React.Component {
    render() {
        const { t, userImage, fullName, expand, lang } = this.props;
        // const isAdmin = (getIsAdmin() === 'true')
        // const isNPIAdmin = (getIsNpiAdmin() === 'true') //getIsNpiAdmin()
        return (
            <React.Fragment>
                <div className="item line"></div>
                <div className="item ">
                    <div className="userImage">
                        {expand ? (
                            <React.Fragment>
                                <div className="imageItem">{userImage}</div>
                                <div className="contentItem">
                                    <div className="fullName">
                                        <p>{fullName}</p>
                                    </div>
                                    <div className="logout" onClick={this.props.logout}>
                                        <p>{t('common.logout')}</p>
                                    </div>
                                </div>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <div className="" onClick={this.props.onClickExpand}>
                                    {userImage}
                                </div>
                            </React.Fragment>
                        )}
                    </div>
                </div>

                {/* Transfer  	 */}
                {/* <GenerateItemMenu
					icon={{
						"name": 'sync',
						"color": 'grey',
						"size": 'big',
					}}
					menuName={t('transfer.transfer')}
					fn={this.props.onClickTransfer}
					data={this.props}
				/> */}

                {/* Rm Tag */}
                <GenerateItemMenu
                    icon={{
                        name: 'qrcode',
                        color: 'grey',
                        size: 'big',
                    }}
                    menuName={t('warehouse.rmtag')}
                    fn={this.props.onClickRmTag}
                    data={this.props}
                />

                {/* Pd Tag */}
                <GenerateItemMenu
                    icon={{
                        name: 'qrcode',
                        color: 'grey',
                        size: 'big',
                    }}
                    menuName={t('warehouse.pdtag')}
                    fn={this.props.onClickPdTag}
                    data={this.props}
                />

                {/* Settings */}
                <GenerateItemMenu
                    icon={{
                        name: 'setting',
                        color: 'grey',
                        size: 'big',
                    }}
                    menuName={t('menu.settings')}
                    fn={this.props.onClickSettings}
                    data={this.props}
                />

                {/* **** Info */}
                <div className="item line"></div>
                <div className={`item`}>
                    <div className="itemIcon">
                        {expand ? (
                            <React.Fragment>
                                <div className="imageItem" onClick={this.props.onClickInfo}>
                                    <Icon name={'info circle'} color={'grey'} size={'big'} className="cursorPointer" />
                                </div>
                                <div className="contentItem" onClick={this.props.onClickInfo}>
                                    <div className="headerText">
                                        <p>{t('menu.about')}</p>
                                    </div>
                                </div>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <div className="" onClick={this.props.onClickExpand}>
                                    <Icon name={'info circle'} color={'grey'} size={'big'} className="cursorPointer" />
                                </div>
                            </React.Fragment>
                        )}
                    </div>
                </div>

                {/* <div className="item line"></div> */}
                <div className="item bottom">
                    <div className="language">
                        <Image
                            src={'/assets/images/us.png'}
                            onClick={() => (lang === 'en' ? true : this.props.switchLang(lang))}
                            className={`flagMenu marginLeft10 ${lang === 'en' ? 'active' : ''}`}
                        />
                        <Image
                            src={'/assets/images/th.png'}
                            onClick={() => (lang === 'th' ? true : this.props.switchLang(lang))}
                            className={`flagMenu marginLeft10 ${lang === 'th' ? 'active' : ''}`}
                        />
                    </div>
                    <div>
                        <p>
                            {t('common.version')}
                            {VERSION_NO}
                        </p>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default compose(withRouter, translate)(MenuMaster);
